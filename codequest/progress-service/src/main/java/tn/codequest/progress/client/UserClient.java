package tn.codequest.progress.client;

public class UserClient {
    public record UserDto(Long id, String name, String email, String role) {}

    private final String baseUrl = HttpClientSupport.envOrDefault("USER_SERVICE_URL", "http://localhost:8081");

    public UserDto getUser(Long userId) {
        return HttpClientSupport.getJsonOrNull(baseUrl + "/api/users/" + userId, "user-service", UserDto.class);
    }
}
