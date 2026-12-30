package tn.codequest.course;

import com.sun.net.httpserver.HttpServer;
import tn.codequest.course.client.UserClient;
import tn.codequest.course.resource.RestRouter;
import tn.codequest.course.service.CourseService;
import tn.codequest.course.service.GroupService;
import tn.codequest.course.service.LessonService;

import java.io.IOException;
import java.net.InetSocketAddress;

public class Main {
    public static void main(String[] args) throws IOException {
        CourseService courseService = new CourseService();
        courseService.seed();

        LessonService lessonService = new LessonService();
        GroupService groupService = new GroupService(new UserClient());
        RestRouter router = new RestRouter(courseService, lessonService, groupService);

        HttpServer server = HttpServer.create(new InetSocketAddress(8082), 0);
        server.createContext("/api/courses", router::handle);
        server.createContext("/api/lessons", router::handle);
        server.createContext("/api/exercises", router::handle);
        server.createContext("/api/groups", router::handle);
        server.start();
        System.out.println("course-service : http://localhost:8082");
    }
}
