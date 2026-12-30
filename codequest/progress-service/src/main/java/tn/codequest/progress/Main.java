package tn.codequest.progress;

import com.sun.net.httpserver.HttpServer;
import tn.codequest.progress.client.AcademicSoapClient;
import tn.codequest.progress.client.AssessmentClient;
import tn.codequest.progress.client.CertificateSoapClient;
import tn.codequest.progress.client.CourseClient;
import tn.codequest.progress.client.UserClient;
import tn.codequest.progress.resource.RestRouter;
import tn.codequest.progress.service.CertificateService;
import tn.codequest.progress.service.EnrollmentService;
import tn.codequest.progress.service.PublicationService;

import java.io.IOException;
import java.net.InetSocketAddress;

public class Main {
    public static void main(String[] args) throws IOException {
        UserClient userClient = new UserClient();
        CourseClient courseClient = new CourseClient();
        AssessmentClient assessmentClient = new AssessmentClient();
        CertificateSoapClient certificateSoapClient = new CertificateSoapClient();
        AcademicSoapClient academicSoapClient = new AcademicSoapClient();

        CertificateService certificateService = new CertificateService(certificateSoapClient, userClient, courseClient);
        EnrollmentService enrollmentService = new EnrollmentService(userClient, courseClient, assessmentClient, certificateService);
        PublicationService publicationService = new PublicationService(courseClient, userClient, assessmentClient, academicSoapClient);

        HttpServer server = HttpServer.create(new InetSocketAddress(8084), 0);
        server.createContext("/api", new RestRouter(enrollmentService, certificateService, publicationService)::handle);
        server.start();
        System.out.println("progress-service : http://localhost:8084");
    }
}
