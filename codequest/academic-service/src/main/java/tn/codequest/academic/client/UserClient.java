package tn.codequest.academic.client;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

public class UserClient {
    public record UserDto(Long id, String name, String email, String role) {}

    private static final HttpClient HTTP = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(3))
            .build();
    private static final ObjectMapper JSON = new ObjectMapper()
            .configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);

    private final String baseUrl;

    public UserClient() {
        String env = System.getenv("USER_SERVICE_URL");
        this.baseUrl = (env == null || env.isBlank()) ? "http://localhost:8081" : env;
    }

    /** Retourne l'utilisateur, ou null s'il n'existe pas (HTTP 404). */
    public UserDto getUser(Long userId) {
        if (userId == null) return null;
        HttpRequest req = HttpRequest.newBuilder(URI.create(baseUrl + "/api/users/" + userId))
                .timeout(Duration.ofSeconds(5))
                .GET()
                .build();
        try {
            HttpResponse<String> res = HTTP.send(req, HttpResponse.BodyHandlers.ofString());
            if (res.statusCode() == 404) {
                return null;
            }
            if (res.statusCode() >= 500) {
                throw new ServiceUnavailableException("user-service indisponible (HTTP " + res.statusCode() + ")");
            }
            if (res.statusCode() < 200 || res.statusCode() >= 300) {
                throw new IllegalArgumentException("user-service a renvoyé HTTP " + res.statusCode());
            }
            return JSON.readValue(res.body(), UserDto.class);
        } catch (IOException e) {
            throw new ServiceUnavailableException("user-service injoignable", e);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new ServiceUnavailableException("user-service interrompu", e);
        }
    }
}
