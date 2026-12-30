package tn.codequest.academic.client;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.NoSuchElementException;

public class AssessmentClient {
    public record SubmissionResult(boolean passed, String message) {}
    record SubmitRequest(Long userId, String code) {}

    private static final HttpClient HTTP = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(3))
            .build();
    private static final ObjectMapper JSON = new ObjectMapper()
            .configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);

    private final String baseUrl;

    public AssessmentClient() {
        String env = System.getenv("ASSESSMENT_SERVICE_URL");
        this.baseUrl = (env == null || env.isBlank()) ? "http://localhost:8083" : env;
    }

    /**
     * Envoie la réponse de l'étudiant à assessment-service
     * (POST /api/exercises/{exerciseId}/submissions) et retourne le verdict.
     */
    public SubmissionResult submit(Long exerciseId, Long userId, String code) {
        HttpRequest req;
        try {
            String body = JSON.writeValueAsString(new SubmitRequest(userId, code));
            req = HttpRequest.newBuilder(
                            URI.create(baseUrl + "/api/exercises/" + exerciseId + "/submissions"))
                    .timeout(Duration.ofSeconds(30))
                    .header("Content-Type", "application/json; charset=utf-8")
                    .POST(HttpRequest.BodyPublishers.ofString(body))
                    .build();
        } catch (IOException e) {
            throw new IllegalStateException("Impossible de sérialiser la soumission", e);
        }

        try {
            HttpResponse<String> res = HTTP.send(req, HttpResponse.BodyHandlers.ofString());
            if (res.statusCode() == 404) {
                throw new NoSuchElementException("Exercice introuvable côté assessment-service : " + exerciseId);
            }
            if (res.statusCode() >= 500) {
                throw new ServiceUnavailableException(
                        "assessment-service indisponible (HTTP " + res.statusCode() + ")");
            }
            if (res.statusCode() < 200 || res.statusCode() >= 300) {
                throw new IllegalArgumentException(errorMessage(res.body(),
                        "assessment-service a renvoyé HTTP " + res.statusCode()));
            }
            SubmissionResult result = JSON.readValue(res.body(), SubmissionResult.class);
            if (result == null) {
                throw new IllegalStateException("Réponse vide de assessment-service");
            }
            return result;
        } catch (IOException e) {
            throw new ServiceUnavailableException("assessment-service injoignable", e);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new ServiceUnavailableException("assessment-service interrompu", e);
        }
    }

    private static String errorMessage(String body, String fallback) {
        try {
            JsonNode node = JSON.readTree(body);
            String message = node != null && node.hasNonNull("message") ? node.get("message").asText() : null;
            return message != null && !message.isBlank() ? message : fallback;
        } catch (IOException ignored) {
            return fallback;
        }
    }
}
