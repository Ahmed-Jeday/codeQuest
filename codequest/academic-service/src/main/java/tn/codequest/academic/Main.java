package tn.codequest.academic;

import com.sun.net.httpserver.HttpServer;
import tn.codequest.academic.client.AssessmentClient;
import tn.codequest.academic.client.CourseClient;
import tn.codequest.academic.client.UserClient;
import tn.codequest.academic.resource.RestRouter;
import tn.codequest.academic.service.ProgressService;
import tn.codequest.academic.service.RoomService;
import tn.codequest.academic.service.SubmissionService;

import java.io.IOException;
import java.net.InetSocketAddress;

public class Main {
    public static void main(String[] args) throws IOException {
        UserClient userClient = new UserClient();
        CourseClient courseClient = new CourseClient();
        AssessmentClient assessmentClient = new AssessmentClient();

        RoomService roomService = new RoomService(userClient, courseClient);
        ProgressService progressService = new ProgressService(userClient);
        SubmissionService submissionService = new SubmissionService(assessmentClient, progressService);

        RestRouter router = new RestRouter(roomService, submissionService, progressService);
        HttpServer server = HttpServer.create(new InetSocketAddress(8086), 0);
        server.createContext("/api", router::handle);
        server.start();
        System.out.println("academic-service : http://localhost:8086");
    }
}
