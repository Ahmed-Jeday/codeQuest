package tn.codequest.progress.service;

import jakarta.persistence.EntityManager;
import tn.codequest.progress.client.AssessmentClient;
import tn.codequest.progress.client.CourseClient;
import tn.codequest.progress.client.UserClient;
import tn.codequest.progress.model.CertificateRequest;
import tn.codequest.progress.model.Enrollment;
import tn.codequest.progress.model.LessonProgress;

import java.util.List;
import java.util.NoSuchElementException;

public class EnrollmentService {
    public record ProgressView(Enrollment enrollment, List<LessonProgress> lessons, CertificateRequest certificate) {}
    public record ValidationResult(Enrollment enrollment, CertificateRequest certificate) {}

    private static final double MIN_QUIZ_SCORE = 60.0;

    private final UserClient userClient;
    private final CourseClient courseClient;
    private final AssessmentClient assessmentClient;
    private final CertificateService certificateService;

    public EnrollmentService(
            UserClient userClient,
            CourseClient courseClient,
            AssessmentClient assessmentClient,
            CertificateService certificateService) {
        this.userClient = userClient;
        this.courseClient = courseClient;
        this.assessmentClient = assessmentClient;
        this.certificateService = certificateService;
    }

    public Enrollment enroll(Long userId, Long courseId) {
        if (userId == null || courseId == null) {
            throw new IllegalArgumentException("userId et courseId sont obligatoires");
        }
        if (userClient.getUser(userId) == null) {
            throw new NoSuchElementException("Utilisateur introuvable : " + userId);
        }
        if (courseClient.getCourse(courseId) == null) {
            throw new NoSuchElementException("Cours introuvable : " + courseId);
        }

        return JpaUtil.inTx(em -> {
            if (findEnrollment(em, userId, courseId) != null) {
                throw new IllegalStateException("L'utilisateur est déjà inscrit à ce cours");
            }
            Enrollment enrollment = new Enrollment(userId, courseId);
            em.persist(enrollment);
            return enrollment;
        });
    }

    public ProgressView getProgress(Long userId, Long courseId) {
        return JpaUtil.read(em -> {
            Enrollment enrollment = findEnrollment(em, userId, courseId);
            if (enrollment == null) {
                throw new NoSuchElementException("Inscription introuvable");
            }
            List<LessonProgress> lessons = em.createQuery(
                            "SELECT lp FROM LessonProgress lp WHERE lp.enrollmentId = :eid ORDER BY lp.lessonId",
                            LessonProgress.class)
                    .setParameter("eid", enrollment.getId())
                    .getResultList();
            CertificateRequest cert = findCertificateByEnrollment(em, enrollment.getId());
            return new ProgressView(enrollment, lessons, cert);
        });
    }

    public LessonProgress completeLesson(Long userId, Long courseId, Long lessonId) {
        if (userId == null || courseId == null || lessonId == null) {
            throw new IllegalArgumentException("userId, courseId et lessonId sont obligatoires");
        }
        return JpaUtil.inTx(em -> {
            Enrollment enrollment = findEnrollment(em, userId, courseId);
            if (enrollment == null) {
                throw new NoSuchElementException("Inscription introuvable");
            }
            LessonProgress lp = em.createQuery(
                            "SELECT lp FROM LessonProgress lp WHERE lp.enrollmentId = :eid AND lp.lessonId = :lid",
                            LessonProgress.class)
                    .setParameter("eid", enrollment.getId())
                    .setParameter("lid", lessonId)
                    .getResultStream().findFirst().orElse(null);
            if (lp == null) {
                lp = new LessonProgress(enrollment.getId(), lessonId, true);
                em.persist(lp);
            } else {
                lp.setCompleted(true);
            }
            return lp;
        });
    }

    public ValidationResult validateAttempt(Long attemptId) {
        if (attemptId == null) {
            throw new IllegalArgumentException("attemptId obligatoire");
        }
        // 1. Lire la tentative depuis assessment-service (sans faire confiance au score envoyé par React)
        AssessmentClient.AttemptDto attempt = assessmentClient.getAttempt(attemptId);
        if (attempt == null) {
            throw new NoSuchElementException("Tentative introuvable : " + attemptId);
        }

        // 2. Vérifier score >= 60 % et validation de tous les exercices
        if (attempt.scorePercent() < MIN_QUIZ_SCORE) {
            throw new IllegalArgumentException("Score insuffisant (< 60 %)");
        }
        AssessmentClient.CourseResultsDto results =
                assessmentClient.getUserCourseResults(attempt.userId(), attempt.courseId());
        if (results == null || !results.allExercisesValidated()) {
            throw new IllegalArgumentException("Tous les exercices du cours doivent être validés");
        }

        // 3. Lire le cours et l'étudiant (503 si un service est indisponible, avant toute écriture)
        CourseClient.CourseDto course = courseClient.getCourse(attempt.courseId());
        if (course == null) {
            throw new NoSuchElementException("Cours introuvable : " + attempt.courseId());
        }
        UserClient.UserDto student = userClient.getUser(attempt.userId());
        if (student == null) {
            throw new NoSuchElementException("Étudiant introuvable : " + attempt.userId());
        }

        // 4. Transaction 1 : cours COMPLETED, XP ajoutés une seule fois, certificat PENDING
        int rewardXp = course.xpReward() != null ? course.xpReward() : 100;
        ValidationResult tx1Result = JpaUtil.inTx(em -> {
            Enrollment enrollment = findEnrollment(em, attempt.userId(), attempt.courseId());
            if (enrollment == null) {
                throw new NoSuchElementException("Inscription introuvable pour cet utilisateur et ce cours");
            }
            enrollment.markCompleted(rewardXp);

            CertificateRequest cert = findCertificateByEnrollment(em, enrollment.getId());
            if (cert == null) {
                cert = new CertificateRequest(enrollment.getId());
                em.persist(cert);
            }
            return new ValidationResult(enrollment, cert);
        });

        // 5 & 6. Appel SOAP hors transaction + Transaction 2
        CertificateRequest updatedCert = certificateService.dispatchSoapIfNeeded(
                tx1Result.certificate(), tx1Result.enrollment(), student, course, attempt.scorePercent());
        return new ValidationResult(tx1Result.enrollment(), updatedCert);
    }

    static Enrollment findEnrollment(EntityManager em, Long userId, Long courseId) {
        return em.createQuery(
                        "SELECT e FROM Enrollment e WHERE e.userId = :uid AND e.courseId = :cid",
                        Enrollment.class)
                .setParameter("uid", userId)
                .setParameter("cid", courseId)
                .getResultStream().findFirst().orElse(null);
    }

    static CertificateRequest findCertificateByEnrollment(EntityManager em, Long enrollmentId) {
        return em.createQuery(
                        "SELECT c FROM CertificateRequest c WHERE c.enrollmentId = :eid",
                        CertificateRequest.class)
                .setParameter("eid", enrollmentId)
                .getResultStream().findFirst().orElse(null);
    }
}
