package tn.codequest.progress.resource;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.sun.net.httpserver.HttpExchange;
import tn.codequest.progress.client.ServiceUnavailableException;
import tn.codequest.progress.service.CertificateService;
import tn.codequest.progress.service.EnrollmentService;
import tn.codequest.progress.service.PublicationService;

import java.io.IOException;
import java.util.Map;
import java.util.NoSuchElementException;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class RestRouter {
    record EnrollRequest(Long userId, Long courseId) {}
    record PublicationRequest(Long groupId, Long courseId) {}

    private static final Pattern PROGRESS_PATTERN =
            Pattern.compile("^/api/progress/(\\d+)/courses/(\\d+)$");
    private static final Pattern LESSON_COMPLETE_PATTERN =
            Pattern.compile("^/api/progress/(\\d+)/courses/(\\d+)/lessons/(\\d+)$");
    private static final Pattern ATTEMPT_VALIDATE_PATTERN =
            Pattern.compile("^/api/progress/attempts/(\\d+)/validate$");
    private static final Pattern CERT_RETRY_PATTERN =
            Pattern.compile("^/api/certificates/(\\d+)/retry$");
    private static final Pattern PUB_RETRY_PATTERN =
            Pattern.compile("^/api/publications/([^/]+)/retry$");

    private final EnrollmentService enrollmentService;
    private final CertificateService certificateService;
    private final PublicationService publicationService;
    private final ObjectMapper json = new ObjectMapper();

    public RestRouter(
            EnrollmentService enrollmentService,
            CertificateService certificateService,
            PublicationService publicationService) {
        this.enrollmentService = enrollmentService;
        this.certificateService = certificateService;
        this.publicationService = publicationService;
    }

    public void handle(HttpExchange ex) throws IOException {
        var headers = ex.getResponseHeaders();
        headers.add("Access-Control-Allow-Origin", "http://localhost:5173");
        headers.add("Access-Control-Allow-Headers", "Content-Type");
        headers.add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");

        try (ex) {
            String method = ex.getRequestMethod();
            if ("OPTIONS".equals(method)) {
                ex.sendResponseHeaders(204, -1);
                return;
            }
            String path = ex.getRequestURI().getPath();

            try {
                if ("POST".equals(method) && "/api/enrollments".equals(path)) {
                    EnrollRequest req = readBody(ex, EnrollRequest.class);
                    send(ex, 201, enrollmentService.enroll(req.userId(), req.courseId()));
                    return;
                }

                Matcher m = PROGRESS_PATTERN.matcher(path);
                if ("GET".equals(method) && m.matches()) {
                    Long userId = Long.parseLong(m.group(1));
                    Long courseId = Long.parseLong(m.group(2));
                    send(ex, 200, enrollmentService.getProgress(userId, courseId));
                    return;
                }

                m = LESSON_COMPLETE_PATTERN.matcher(path);
                if ("POST".equals(method) && m.matches()) {
                    Long userId = Long.parseLong(m.group(1));
                    Long courseId = Long.parseLong(m.group(2));
                    Long lessonId = Long.parseLong(m.group(3));
                    send(ex, 200, enrollmentService.completeLesson(userId, courseId, lessonId));
                    return;
                }

                m = ATTEMPT_VALIDATE_PATTERN.matcher(path);
                if ("POST".equals(method) && m.matches()) {
                    Long attemptId = Long.parseLong(m.group(1));
                    send(ex, 200, enrollmentService.validateAttempt(attemptId));
                    return;
                }

                m = CERT_RETRY_PATTERN.matcher(path);
                if ("POST".equals(method) && m.matches()) {
                    Long certId = Long.parseLong(m.group(1));
                    send(ex, 200, certificateService.retryCertificate(certId));
                    return;
                }

                if ("POST".equals(method) && "/api/publications".equals(path)) {
                    PublicationRequest req = readBody(ex, PublicationRequest.class);
                    send(ex, 201, publicationService.publishGroupGrades(req.groupId(), req.courseId()));
                    return;
                }

                m = PUB_RETRY_PATTERN.matcher(path);
                if ("POST".equals(method) && m.matches()) {
                    send(ex, 200, publicationService.retryPublication(m.group(1)));
                    return;
                }

                send(ex, 404, Map.of("message", "Route introuvable"));
            } catch (JsonProcessingException e) {
                send(ex, 400, Map.of("message", "JSON invalide"));
            } catch (IllegalArgumentException e) {
                send(ex, 400, Map.of("message", e.getMessage()));
            } catch (NoSuchElementException e) {
                send(ex, 404, Map.of("message", e.getMessage()));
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
