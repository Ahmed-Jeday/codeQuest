package tn.codequest.assessment.resource;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.sun.net.httpserver.HttpExchange;
import tn.codequest.assessment.client.ServiceUnavailableException;
import tn.codequest.assessment.service.QuizService;
import tn.codequest.assessment.service.ResultService;
import tn.codequest.assessment.service.SubmissionService;

import java.io.IOException;
import java.util.Map;
import java.util.NoSuchElementException;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class RestRouter {
    record SubmissionRequest(Long userId, String code) {}
    record AttemptRequest(Long userId, Map<Long, Long> answers) {}

    private static final Pattern EXERCISE_SUBMISSIONS =
            Pattern.compile("^/api/exercises/(\\d+)/submissions$");
    private static final Pattern QUIZ_ID =
            Pattern.compile("^/api/quizzes/(\\d+)$");
    private static final Pattern QUIZ_ATTEMPTS =
            Pattern.compile("^/api/quizzes/(\\d+)/attempts$");
    private static final Pattern ATTEMPT_ID =
            Pattern.compile("^/api/attempts/(\\d+)$");
    private static final Pattern USER_COURSE_RESULTS =
            Pattern.compile("^/api/users/(\\d+)/courses/(\\d+)/results$");

    private final QuizService quizService;
    private final SubmissionService submissionService;
    private final ResultService resultService;
    private final ObjectMapper json = new ObjectMapper().registerModule(new JavaTimeModule());

    public RestRouter(QuizService quizService, SubmissionService submissionService, ResultService resultService) {
        this.quizService = quizService;
        this.submissionService = submissionService;
        this.resultService = resultService;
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
                Matcher m = EXERCISE_SUBMISSIONS.matcher(path);
                if ("POST".equals(method) && m.matches()) {
                    SubmissionRequest r = readBody(ex, SubmissionRequest.class);
                    send(ex, 201, submissionService.submit(Long.parseLong(m.group(1)), r.userId(), r.code()));
                    return;
                }

                m = QUIZ_ID.matcher(path);
                if ("GET".equals(method) && m.matches()) {
                    send(ex, 200, quizService.getQuiz(Long.parseLong(m.group(1))));
                    return;
                }

                m = QUIZ_ATTEMPTS.matcher(path);
                if ("POST".equals(method) && m.matches()) {
                    AttemptRequest r = readBody(ex, AttemptRequest.class);
                    send(ex, 201, quizService.submitAttempt(Long.parseLong(m.group(1)), r.userId(), r.answers()));
                    return;
                }

                m = ATTEMPT_ID.matcher(path);
                if ("GET".equals(method) && m.matches()) {
                    send(ex, 200, quizService.getAttempt(Long.parseLong(m.group(1))));
                    return;
                }

                m = USER_COURSE_RESULTS.matcher(path);
                if ("GET".equals(method) && m.matches()) {
                    send(ex, 200, resultService.getUserCourseResults(
                            Long.parseLong(m.group(1)),
                            Long.parseLong(m.group(2))));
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
