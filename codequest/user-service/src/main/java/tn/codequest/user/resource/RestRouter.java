package tn.codequest.user.resource;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.sun.net.httpserver.HttpExchange;
import tn.codequest.user.model.User;
import tn.codequest.user.service.UserService;
import java.io.IOException;
import java.util.Map;

public class RestRouter {
    record AuthRequest(String name, String email, String password, String role) {}

    private final UserService service = new UserService();
    private final ObjectMapper json = new ObjectMapper();

    public void handle(HttpExchange ex) throws IOException {
        var headers = ex.getResponseHeaders();
        headers.add("Access-Control-Allow-Origin", "http://localhost:5173");
        headers.add("Access-Control-Allow-Headers", "Content-Type");
        headers.add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");

        try (ex) {
            if (ex.getRequestMethod().equals("OPTIONS")) {
                ex.sendResponseHeaders(204, -1);
                return;
            }
            String path = ex.getRequestURI().getPath();
            String method = ex.getRequestMethod();
            if ("GET".equals(method) && path.matches("^/api/users/\\d+$")) {
                Long id = Long.parseLong(path.substring("/api/users/".length()));
                User u = service.findById(id);
                if (u == null) {
                    send(ex, 404, Map.of("message", "Utilisateur introuvable"));
                } else {
                    send(ex, 200, Map.of(
                            "id", u.getId(), "name", u.getName(),
                            "email", u.getEmail(), "role", u.getRole()));
                }
                return;
            }
            boolean register = path.equals("/api/users");
            boolean login = path.equals("/api/users/login");
            if (!method.equals("POST") || !(register || login)) {
                send(ex, 404, Map.of("message", "Route introuvable"));
                return;
            }
            try {
                AuthRequest r = json.readValue(ex.getRequestBody(), AuthRequest.class);
                if (r == null) throw new IllegalArgumentException("Corps vide");
                User u = register
                        ? service.register(r.name(), r.email(), r.password(), r.role())
                        : service.login(r.email(), r.password());
                send(ex, register ? 201 : 200, Map.of(
                        "id", u.getId(), "name", u.getName(),
                        "email", u.getEmail(), "role", u.getRole()));
            } catch (JsonProcessingException e) {
                send(ex, 400, Map.of("message", "JSON invalide"));
            } catch (IllegalArgumentException e) {
                send(ex, 400, Map.of("message", e.getMessage()));
            } catch (Exception e) {
                e.printStackTrace();
                send(ex, 500, Map.of("message", "Erreur interne"));
            }
        }
    }

    private void send(HttpExchange ex, int status, Object body) throws IOException {
        byte[] bytes = json.writeValueAsBytes(body);
        ex.getResponseHeaders().add("Content-Type", "application/json; charset=utf-8");
        ex.sendResponseHeaders(status, bytes.length);
        ex.getResponseBody().write(bytes);
    }
}
