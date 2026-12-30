package tn.codequest.progress.client;

public class AssessmentClient {
    public record AttemptDto(Long id, Long userId, Long courseId, double scorePercent, boolean passed) {}
    public record CourseResultsDto(boolean allExercisesValidated, double exerciseAveragePercent, double quizScorePercent) {}

    private final String baseUrl = HttpClientSupport.envOrDefault("ASSESSMENT_SERVICE_URL", "http://localhost:8083");

    public AttemptDto getAttempt(Long attemptId) {
        return HttpClientSupport.getJsonOrNull(baseUrl + "/api/attempts/" + attemptId, "assessment-service", AttemptDto.class);
    }

    public CourseResultsDto getUserCourseResults(Long userId, Long courseId) {
        return HttpClientSupport.getJsonOrNull(
                baseUrl + "/api/users/" + userId + "/courses/" + courseId + "/results",
                "assessment-service",
                CourseResultsDto.class);
    }
}
