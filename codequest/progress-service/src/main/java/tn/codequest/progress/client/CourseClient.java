package tn.codequest.progress.client;

import java.util.List;

public class CourseClient {
    public record CourseDto(Long id, String title, Integer xpReward) {}
    public record GroupDto(Long id, String name, Long courseId, List<Long> studentIds) {}

    private final String baseUrl = HttpClientSupport.envOrDefault("COURSE_SERVICE_URL", "http://localhost:8082");

    public CourseDto getCourse(Long courseId) {
        return HttpClientSupport.getJsonOrNull(baseUrl + "/api/courses/" + courseId, "course-service", CourseDto.class);
    }

    public GroupDto getGroup(Long groupId) {
        return HttpClientSupport.getJsonOrNull(baseUrl + "/api/groups/" + groupId, "course-service", GroupDto.class);
    }
}
