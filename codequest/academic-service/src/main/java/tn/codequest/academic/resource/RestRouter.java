package tn.codequest.academic.resource;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.sun.net.httpserver.HttpExchange;
import tn.codequest.academic.client.ServiceUnavailableException;
import tn.codequest.academic.service.ForbiddenException;
import tn.codequest.academic.service.ProgressService;
import tn.codequest.academic.service.RoomService;
import tn.codequest.academic.service.SubmissionService;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class RestRouter {
    record RoomRequest(Long professorId, String name, List<Long> exerciseIds) {}
    record JoinRequest(Long studentId, String code) {}
    record SubmissionRequest(Long studentId, Long exerciseId, String answer) {}

    private static final Pattern ROOMS = Pattern.compile("^/api/rooms$");
    private static final Pattern ROOMS_JOIN = Pattern.compile("^/api/rooms/join$");
    private static final Pattern ROOMS_PROFESSOR = Pattern.compile("^/api/rooms/professor/(\\d+)$");
    private static final Pattern ROOMS_STUDENT = Pattern.compile("^/api/rooms/student/(\\d+)$");
    private static final Pattern ROOM_EXERCISES = Pattern.compile("^/api/rooms/(\\d+)/exercises$");
    private static final Pattern ROOM_SUBMISSIONS = Pattern.compile("^/api/rooms/(\\d+)/submissions$");
    private static final Pattern STUDENT_RESULTS =
            Pattern.compile("^/api/rooms/(\\d+)/students/(\\d+)/results$");
    private static final Pattern ROOM_RESULTS = Pattern.compile("^/api/rooms/(\\d+)/results$");

    private final RoomService roomService;
    private final SubmissionService submissionService;
    private final ProgressService progressService;
    private final ObjectMapper json = new ObjectMapper();

    public RestRouter(RoomService roomService, SubmissionService submissionService,
                      ProgressService progressService) {
        this.roomService = roomService;
        this.submissionService = submissionService;
        this.progressService = progressService;
    }

    public void handle(HttpExchange ex) throws IOException {
        var headers = ex.getResponseHeaders();
        headers.add("Access-Control-Allow-Origin", "http://localhost:5173");
        headers.add("Access-Control-Allow-Headers", "Content-Type, X-User-Id");
        headers.add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");

        try (ex) {
            String method = ex.getRequestMethod();
            if ("OPTIONS".equals(method)) {
                ex.sendResponseHeaders(204, -1);
                return;
            }
            String path = ex.getRequestURI().getPath();

            try {
                Matcher m = ROOMS.matcher(path);
                if ("POST".equals(method) && m.matches()) {
                    RoomRequest r = readBody(ex, RoomRequest.class);
                    send(ex, 201, roomService.createRoom(r.professorId(), r.name(), r.exerciseIds()));
                    return;
                }

                m = ROOMS_JOIN.matcher(path);
                if ("POST".equals(method) && m.matches()) {
                    JoinRequest r = readBody(ex, JoinRequest.class);
                    send(ex, 200, roomService.joinRoom(r.studentId(), r.code()));
                    return;
                }

                m = ROOMS_PROFESSOR.matcher(path);
                if ("GET".equals(method) && m.matches()) {
                    send(ex, 200, roomService.listProfessorRooms(Long.parseLong(m.group(1))));
                    return;
                }

                m = ROOMS_STUDENT.matcher(path);
                if ("GET".equals(method) && m.matches()) {
                    send(ex, 200, roomService.listStudentRooms(Long.parseLong(m.group(1))));
                    return;
                }

                m = ROOM_EXERCISES.matcher(path);
                if ("GET".equals(method) && m.matches()) {
                    send(ex, 200, roomService.getRoomExercises(Long.parseLong(m.group(1))));
                    return;
                }

                m = ROOM_SUBMISSIONS.matcher(path);
                if ("POST".equals(method) && m.matches()) {
                    SubmissionRequest r = readBody(ex, SubmissionRequest.class);
                    send(ex, 201, submissionService.submit(
                            Long.parseLong(m.group(1)), r.studentId(), r.exerciseId(), r.answer()));
                    return;
                }

                m = STUDENT_RESULTS.matcher(path);
                if ("GET".equals(method) && m.matches()) {
                    send(ex, 200, progressService.getStudentResults(
                            Long.parseLong(m.group(1)), Long.parseLong(m.group(2))));
                    return;
                }

                m = ROOM_RESULTS.matcher(path);
                if ("GET".equals(method) && m.matches()) {
                    send(ex, 200, progressService.getRoomResults(Long.parseLong(m.group(1))));
                    return;
                }

                send(ex, 404, Map.of("message", "Route introuvable"));
            } catch (JsonProcessingException e) {
                send(ex, 400, Map.of("message", "JSON invalide"));
            } catch (IllegalArgumentException e) {
                send(ex, 400, Map.of("message", e.getMessage()));
            } catch (NoSuchElementException e) {
                send(ex, 404, Map.of("message", e.getMessage()));
            } catch (ForbiddenException e) {
                send(ex, 403, Map.of("message", e.getMessage()));
            } catch (IllegalStateException e) {
                send(ex, 409, Map.of("message", e.getMessage()));
            } catch (ServiceUnavailableException e) {
                send(ex, 503, Map.of("message", e.getMessage()));
            } catch (Exception e) {
                e.printStackTrace();
                send(ex, 500, Map.of("message", "Erreur interne"));
            }
        }
    }

    private <T> T readBody(HttpExchange ex, Class<T> type) throws IOException {
        T body = json.readValue(ex.getRequestBody(), type);
        if (body == null) {
            throw new IllegalArgumentException("Corps vide");
        }
        return body;
    }

    private void send(HttpExchange ex, int status, Object body) throws IOException {
        byte[] bytes = json.writeValueAsBytes(body);
        ex.getResponseHeaders().add("Content-Type", "application/json; charset=utf-8");
        ex.sendResponseHeaders(status, bytes.length);
        ex.getResponseBody().write(bytes);
    }
}
