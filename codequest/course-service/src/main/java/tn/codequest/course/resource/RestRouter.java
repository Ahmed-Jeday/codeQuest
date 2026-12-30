package tn.codequest.course.resource;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.sun.net.httpserver.HttpExchange;
import tn.codequest.course.client.ServiceUnavailableException;
import tn.codequest.course.service.CourseService;
import tn.codequest.course.service.GroupService;
import tn.codequest.course.service.LessonService;

import java.io.IOException;
import java.util.Map;
import java.util.NoSuchElementException;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class RestRouter {
    record CourseRequest(String title, String language, String description, Boolean available, Integer xpReward) {}
    record GroupRequest(String name, Long courseId, Long teacherId, String year) {}
    record MemberRequest(Long userId) {}

    private static final Pattern COURSE_ID = Pattern.compile("^/api/courses/(\\d+)$");
    private static final Pattern COURSE_LESSONS = Pattern.compile("^/api/courses/(\\d+)/lessons$");
    private static final Pattern COURSE_CHAPTERS = Pattern.compile("^/api/courses/(\\d+)/chapters$");
    private static final Pattern LESSON_EXERCISE = Pattern.compile("^/api/lessons/(\\d+)/exercise$");
    private static final Pattern EXERCISE_SLUG = Pattern.compile("^/api/exercises/slug/([^/]+)$");
    private static final Pattern EXERCISE_ID = Pattern.compile("^/api/exercises/(\\d+)$");
    private static final Pattern GROUP_ID = Pattern.compile("^/api/groups/(\\d+)$");
    private static final Pattern GROUP_MEMBERS = Pattern.compile("^/api/groups/(\\d+)/members$");

    private final CourseService courseService;
    private final LessonService lessonService;
    private final GroupService groupService;
    private final ObjectMapper json = new ObjectMapper();

    public RestRouter(CourseService courseService, LessonService lessonService, GroupService groupService) {
        this.courseService = courseService;
        this.lessonService = lessonService;
        this.groupService = groupService;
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
                if ("/api/courses".equals(path)) {
                    if ("GET".equals(method)) {
                        send(ex, 200, courseService.findAll());
                        return;
                    }
                    if ("POST".equals(method)) {
                        CourseRequest r = readBody(ex, CourseRequest.class);
                        send(ex, 201, courseService.create(r.title(), r.language(), r.description(), r.available(), r.xpReward()));
                        return;
                    }
                }

                Matcher m = COURSE_ID.matcher(path);
                if (m.matches()) {
                    Long id = Long.parseLong(m.group(1));
                    if ("GET".equals(method)) {
                        send(ex, 200, courseService.findById(id));
                        return;
                    }
                    if ("PUT".equals(method)) {
                        CourseRequest r = readBody(ex, CourseRequest.class);
                        send(ex, 200, courseService.update(id, r.title(), r.language(), r.description(), r.available(), r.xpReward()));
                        return;
                    }
                    if ("DELETE".equals(method)) {
                        courseService.delete(id);
                        send(ex, 200, Map.of("message", "Cours supprimé"));
                        return;
                    }
                }

                m = COURSE_LESSONS.matcher(path);
                if ("GET".equals(method) && m.matches()) {
                    send(ex, 200, lessonService.getLessonsByCourse(Long.parseLong(m.group(1))));
                    return;
                }

                m = COURSE_CHAPTERS.matcher(path);
                if ("GET".equals(method) && m.matches()) {
                    send(ex, 200, lessonService.getChaptersByCourse(Long.parseLong(m.group(1))));
                    return;
                }

                m = LESSON_EXERCISE.matcher(path);
                if ("GET".equals(method) && m.matches()) {
                    send(ex, 200, lessonService.getExerciseByLesson(Long.parseLong(m.group(1))));
                    return;
                }

                m = EXERCISE_ID.matcher(path);
                if ("GET".equals(method) && m.matches()) {
                    send(ex, 200, lessonService.getExerciseById(Long.parseLong(m.group(1))));
                    return;
                }

                if ("/api/exercises".equals(path) && "GET".equals(method)) {
                    send(ex, 200, lessonService.listExercises());
                    return;
                }

                m = EXERCISE_SLUG.matcher(path);
                if ("GET".equals(method) && m.matches()) {
                    send(ex, 200, lessonService.getExerciseDetailBySlug(m.group(1)));
                    return;
                }

                if ("/api/groups".equals(path)) {
                    if ("GET".equals(method)) {
                        send(ex, 200, groupService.listGroups());
                        return;
                    }
                    if ("POST".equals(method)) {
                        GroupRequest r = readBody(ex, GroupRequest.class);
                        send(ex, 201, groupService.createGroup(r.name(), r.courseId(), r.teacherId(), r.year()));
                        return;
                    }
                }

                m = GROUP_ID.matcher(path);
                if ("GET".equals(method) && m.matches()) {
                    send(ex, 200, groupService.getGroupWithMembers(Long.parseLong(m.group(1))));
                    return;
                }

                m = GROUP_MEMBERS.matcher(path);
                if ("POST".equals(method) && m.matches()) {
                    MemberRequest r = readBody(ex, MemberRequest.class);
                    send(ex, 201, groupService.addMember(Long.parseLong(m.group(1)), r.userId()));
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
