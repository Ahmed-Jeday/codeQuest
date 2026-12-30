package tn.codequest.progress.service;

import tn.codequest.progress.client.CertificateSoapClient;
import tn.codequest.progress.client.CourseClient;
import tn.codequest.progress.client.ServiceUnavailableException;
import tn.codequest.progress.client.SoapFaultException;
import tn.codequest.progress.client.UserClient;
import tn.codequest.progress.model.CertificateRequest;
import tn.codequest.progress.model.Enrollment;

import java.util.NoSuchElementException;

public class CertificateService {
    private final CertificateSoapClient soapClient;
    private final UserClient userClient;
    private final CourseClient courseClient;

    public CertificateService(CertificateSoapClient soapClient, UserClient userClient, CourseClient courseClient) {
        this.soapClient = soapClient;
        this.userClient = userClient;
        this.courseClient = courseClient;
    }

    public CertificateRequest retryCertificate(Long certificateRequestId) {
        if (certificateRequestId == null) {
            throw new IllegalArgumentException("Identifiant de certificat obligatoire");
        }
        record LoadedContext(CertificateRequest cert, Enrollment enrollment) {}
        LoadedContext ctx = JpaUtil.read(em -> {
            CertificateRequest cert = em.find(CertificateRequest.class, certificateRequestId);
            if (cert == null) {
                throw new NoSuchElementException("Demande de certificat introuvable : " + certificateRequestId);
            }
            if ("GENERATED".equals(cert.getStatus())) {
                throw new IllegalStateException("Certificat déjà généré");
            }
            Enrollment enrollment = em.find(Enrollment.class, cert.getEnrollmentId());
            if (enrollment == null) {
                throw new NoSuchElementException("Inscription introuvable : " + cert.getEnrollmentId());
            }
            return new LoadedContext(cert, enrollment);
        });

        UserClient.UserDto student = userClient.getUser(ctx.enrollment().getUserId());
        CourseClient.CourseDto course = courseClient.getCourse(ctx.enrollment().getCourseId());
        if (student == null || course == null) {
            throw new NoSuchElementException("Étudiant ou cours introuvable pour le certificat");
        }

        return dispatchSoapIfNeeded(ctx.cert(), ctx.enrollment(), student, course, 100.0);
    }

    public CertificateRequest dispatchSoapIfNeeded(
            CertificateRequest cert,
            Enrollment enrollment,
            UserClient.UserDto student,
            CourseClient.CourseDto course,
            double score) {
        if ("GENERATED".equals(cert.getStatus())) {
            return cert;
        }
        try {
            String certId = soapClient.genererCertificat(
                    enrollment.getId(),
                    student.name(),
                    course.title(),
                    score);
            return JpaUtil.inTx(em -> {
                CertificateRequest managed = em.find(CertificateRequest.class, cert.getId());
                managed.markGenerated(certId);
                return managed;
            });
        } catch (SoapFaultException fault) {
            return JpaUtil.inTx(em -> {
                CertificateRequest managed = em.find(CertificateRequest.class, cert.getId());
                managed.markFailed(fault.getMessage());
                return managed;
            });
        } catch (ServiceUnavailableException unavailable) {
            // Si SOAP est indisponible, le statut reste PENDING
            return cert;
        }
    }
}
