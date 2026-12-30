package tn.codequest.assessment.client;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.List;

public class CourseClient {
    public record ExerciseDto(Long id, Long lessonId, String question, String starterCode) {}
    public record LessonDto(Long id, Long courseId, String title, int position) {}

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

    public ExerciseDto getExercise(Long exerciseId) {
        return getOrNull(baseUrl + "/api/exercises/" + exerciseId, new TypeReference<>() {});
    }

    public List<LessonDto> getLessonsByCourse(Long courseId) {
        List<LessonDto> lessons = getOrNull(baseUrl + "/api/courses/" + courseId + "/lessons", new TypeReference<>() {});
        return lessons != null ? lessons : List.of();
    }

    public ExerciseDto getExerciseByLesson(Long lessonId) {
        return getOrNull(baseUrl + "/api/lessons/" + lessonId + "/exercise", new TypeReference<>() {});
    }

    private <T> T getOrNull(String url, TypeReference<T> type) {
        HttpRequest req = HttpRequest.newBuilder(URI.create(url))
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
            return JSON.readValue(res.body(), type);
        } catch (IOException e) {
            throw new ServiceUnavailableException("course-service injoignable", e);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new ServiceUnavailableException("course-service interrompu", e);
        }
    }
}
