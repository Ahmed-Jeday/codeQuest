package tn.codequest.assessment.service;

import tn.codequest.assessment.client.CourseClient;
import tn.codequest.assessment.model.Submission;

import java.util.NoSuchElementException;

public class SubmissionService {
    private final CourseClient courseClient;
    private final CodeChecker codeChecker;

    public SubmissionService(CourseClient courseClient, CodeChecker codeChecker) {
        this.courseClient = courseClient;
        this.codeChecker = codeChecker;
    }

    public Submission submit(Long exerciseId, Long userId, String code) {
        if (exerciseId == null || userId == null || code == null) {
            throw new IllegalArgumentException("exerciseId, userId et code sont obligatoires");
        }
        // 404 si l'exercice n'existe pas, 503 si course-service est arrêté
        if (courseClient.getExercise(exerciseId) == null) {
            throw new NoSuchElementException("Exercice introuvable : " + exerciseId);
        }

        CodeChecker.CheckResult result = codeChecker.check(exerciseId, code);
        return JpaUtil.inTx(em -> {
            Submission submission = new Submission(userId, exerciseId, code, result.passed(), result.message());
            em.persist(submission);
            return submission;
        });
    }
}
