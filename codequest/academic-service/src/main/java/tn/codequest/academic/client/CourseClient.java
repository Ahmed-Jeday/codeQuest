package tn.codequest.academic.client;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

public class CourseClient {
    public record ExerciseDto(Long id, Long lessonId, String question, String starterCode, String title, String slug) {}

    private static final HttpClient HTTP = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(3))
            .build();
    private static final ObjectMapper JSON = new ObjectMapper()
            .configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);

    private final String baseUrl;

    public CourseClient() {
        String env = System.getenv("COURSE_SERVICE_URL");
        this.baseUrl = (env == null || env.isBlank()) ? "http://localhost:8082" : env;
    }

    /** Retourne l'exercice, ou null s'il n'existe pas (HTTP 404). */
    public ExerciseDto getExercise(Long exerciseId) {
        if (exerciseId == null) return null;
        HttpRequest req = HttpRequest.newBuilder(URI.create(baseUrl + "/api/exercises/" + exerciseId))
                .timeout(Duration.ofSeconds(5))
                .GET()
                .build();
        try {
            HttpResponse<String> res = HTTP.send(req, HttpResponse.BodyHandlers.ofString());
            if (res.statusCode() == 404) {
                return null;
            }
            if (res.statusCode() >= 500) {
                throw new ServiceUnavailableException("course-service indisponible (HTTP " + res.statusCode() + ")");
            }
            if (res.statusCode() < 200 || res.statusCode() >= 300) {
                throw new IllegalArgumentException("course-service a renvoyé HTTP " + res.statusCode());
            }
            return JSON.readValue(res.body(), ExerciseDto.class);
        } catch (IOException e) {
            throw new ServiceUnavailableException("course-service injoignable", e);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new ServiceUnavailableException("course-service interrompu", e);
        }
    }
}
