package tn.codequest.progress.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import tn.codequest.progress.client.AcademicSoapClient;
import tn.codequest.progress.client.AssessmentClient;
import tn.codequest.progress.client.CourseClient;
import tn.codequest.progress.client.ServiceUnavailableException;
import tn.codequest.progress.client.SoapFaultException;
import tn.codequest.progress.client.UserClient;
import tn.codequest.progress.model.PublicationBatch;

import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.UUID;

public class PublicationService {
    private static final ObjectMapper JSON = new ObjectMapper();

    private final CourseClient courseClient;
    private final UserClient userClient;
    private final AssessmentClient assessmentClient;
    private final AcademicSoapClient academicSoapClient;

    public PublicationService(
            CourseClient courseClient,
            UserClient userClient,
            AssessmentClient assessmentClient,
            AcademicSoapClient academicSoapClient) {
        this.courseClient = courseClient;
        this.userClient = userClient;
        this.assessmentClient = assessmentClient;
        this.academicSoapClient = academicSoapClient;
    }

    public PublicationBatch publishGroupGrades(Long groupId, Long requestedCourseId) {
        if (groupId == null) {
            throw new IllegalArgumentException("groupId obligatoire");
        }
        CourseClient.GroupDto group = courseClient.getGroup(groupId);
        if (group == null) {
            throw new NoSuchElementException("Groupe introuvable : " + groupId);
        }
        Long courseId = requestedCourseId != null ? requestedCourseId : group.courseId();
        if (courseId == null) {
            throw new IllegalArgumentException("courseId introuvable pour ce groupe");
        }

        List<AcademicSoapClient.StudentGrade> grades = new ArrayList<>();
        if (group.studentIds() != null) {
            for (Long studentId : group.studentIds()) {
                UserClient.UserDto student = userClient.getUser(studentId);
                AssessmentClient.CourseResultsDto results = assessmentClient.getUserCourseResults(studentId, courseId);
                double exPct = results != null ? results.exerciseAveragePercent() : 0.0;
                double quizPct = results != null ? results.quizScorePercent() : 0.0;
                double noteSur20 = ((0.60 * exPct + 0.40 * quizPct) / 100.0) * 20.0;
                String name = student != null ? student.name() : ("Étudiant #" + studentId);
                grades.add(new AcademicSoapClient.StudentGrade(studentId, name, noteSur20));
            }
        }

        String batchId = UUID.randomUUID().toString();
        String resultsJson = serializeGrades(grades);

        // Transaction 1 : enregistrer le lot en PUBLICATION_PENDING
        PublicationBatch batch = JpaUtil.inTx(em -> {
            PublicationBatch b = new PublicationBatch(batchId, groupId, courseId, resultsJson);
            em.persist(b);
            return b;
        });

        // Appel SOAP hors transaction + Transaction 2
        return dispatchSoap(batch, grades);
    }

    public PublicationBatch retryPublication(String batchId) {
        if (batchId == null || batchId.isBlank()) {
            throw new IllegalArgumentException("batchId obligatoire");
        }
        PublicationBatch batch = JpaUtil.read(em -> {
            PublicationBatch b = em.find(PublicationBatch.class, batchId);
            if (b == null) {
                throw new NoSuchElementException("Lot de publication introuvable : " + batchId);
            }
            if ("PUBLISHED".equals(b.getStatus())) {
                throw new IllegalStateException("Lot déjà publié");
            }
            return b;
        });

        List<AcademicSoapClient.StudentGrade> grades = deserializeGrades(batch.getResultsJson());
        return dispatchSoap(batch, grades);
    }

    private PublicationBatch dispatchSoap(PublicationBatch batch, List<AcademicSoapClient.StudentGrade> grades) {
        try {
            academicSoapClient.publierNotes(batch.getBatchId(), batch.getGroupId(), batch.getCourseId(), grades);
            return JpaUtil.inTx(em -> {
                PublicationBatch managed = em.find(PublicationBatch.class, batch.getBatchId());
                managed.markPublished();
                return managed;
            });
        } catch (SoapFaultException fault) {
            return JpaUtil.inTx(em -> {
                PublicationBatch managed = em.find(PublicationBatch.class, batch.getBatchId());
                managed.markError(fault.getMessage());
                return managed;
            });
        } catch (ServiceUnavailableException unavailable) {
            // SOAP indisponible : reste PUBLICATION_PENDING
            return batch;
        }
    }

    private String serializeGrades(List<AcademicSoapClient.StudentGrade> grades) {
        try {
            return JSON.writeValueAsString(grades);
        } catch (Exception e) {
            throw new IllegalStateException("Erreur de sérialisation des notes", e);
        }
    }

    private List<AcademicSoapClient.StudentGrade> deserializeGrades(String json) {
        try {
            if (json == null || json.isBlank()) {
                return List.of();
            }
            return JSON.readValue(json, new TypeReference<>() {});
        } catch (Exception e) {
            throw new IllegalStateException("Erreur de lecture des notes du lot", e);
        }
    }
}
