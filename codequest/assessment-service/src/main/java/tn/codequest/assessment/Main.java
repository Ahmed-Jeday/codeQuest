package tn.codequest.assessment;

import com.sun.net.httpserver.HttpServer;
import tn.codequest.assessment.client.CourseClient;
import tn.codequest.assessment.resource.RestRouter;
import tn.codequest.assessment.service.CodeChecker;
import tn.codequest.assessment.service.QuizService;
import tn.codequest.assessment.service.ResultService;
import tn.codequest.assessment.service.SubmissionService;

import java.io.IOException;
import java.net.InetSocketAddress;

public class Main {
    public static void main(String[] args) throws IOException {
        QuizService quizService = new QuizService();
        quizService.seedIfEmpty();

        CourseClient courseClient = new CourseClient();
        SubmissionService submissionService = new SubmissionService(courseClient, new CodeChecker());
        ResultService resultService = new ResultService(courseClient);

        RestRouter router = new RestRouter(quizService, submissionService, resultService);
        HttpServer server = HttpServer.create(new InetSocketAddress(8083), 0);
        server.createContext("/api", router::handle);
        server.start();
        System.out.println("assessment-service : http://localhost:8083");
    }
}
