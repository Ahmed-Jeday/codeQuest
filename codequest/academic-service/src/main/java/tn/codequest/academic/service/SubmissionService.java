package tn.codequest.academic.service;

import tn.codequest.academic.client.AssessmentClient;
import tn.codequest.academic.model.Room;
import tn.codequest.academic.model.RoomExercise;
import tn.codequest.academic.model.Submission;

import java.util.NoSuchElementException;

public class SubmissionService {
    public record SubmissionResultView(Long exerciseId, double score, int maxScore,
                                       boolean passed, double progressPercent) {}

    private final AssessmentClient assessmentClient;
    private final ProgressService progressService;

    public SubmissionService(AssessmentClient assessmentClient, ProgressService progressService) {
        this.assessmentClient = assessmentClient;
        this.progressService = progressService;
    }

    /** Vérifie les droits, corrige via assessment-service, puis enregistre le résultat. */
    public SubmissionResultView submit(Long roomId, Long studentId, Long exerciseId, String answer) {
        if (roomId == null || studentId == null || exerciseId == null) {
            throw new IllegalArgumentException("roomId, studentId et exerciseId sont obligatoires");
        }
        if (answer == null || answer.isBlank()) {
            throw new IllegalArgumentException("La réponse est obligatoire");
        }

        Room room = JpaUtil.read(em -> em.find(Room.class, roomId));
        if (room == null) {
            throw new NoSuchElementException("Salle introuvable : " + roomId);
        }

        Boolean isMember = JpaUtil.read(em -> {
            Long count = em.createQuery(
                            "SELECT COUNT(rs) FROM RoomStudent rs WHERE rs.roomId = :rid AND rs.studentId = :sid",
                            Long.class)
                    .setParameter("rid", roomId)
                    .setParameter("sid", studentId)
                    .getSingleResult();
            return count != null && count > 0;
        });
        if (!Boolean.TRUE.equals(isMember)) {
            throw new ForbiddenException("L'étudiant n'est pas inscrit dans cette salle");
        }

        RoomExercise roomExercise = JpaUtil.read(em -> em.createQuery(
                        "SELECT re FROM RoomExercise re WHERE re.roomId = :rid AND re.exerciseId = :eid",
                        RoomExercise.class)
                .setParameter("rid", roomId)
                .setParameter("eid", exerciseId)
                .setMaxResults(1)
                .getResultStream()
                .findFirst()
                .orElse(null));
        if (roomExercise == null) {
            throw new NoSuchElementException("Exercice absent de cette salle : " + exerciseId);
        }

        int maxScore = roomExercise.getPoints() != null ? roomExercise.getPoints() : 0;
        AssessmentClient.SubmissionResult assessment =
                assessmentClient.submit(exerciseId, studentId, answer);
        boolean passed = assessment.passed();
        double score = passed ? maxScore : 0.0;

        JpaUtil.inTx(em -> {
            Submission existing = em.createQuery(
                            "SELECT s FROM Submission s WHERE s.roomId = :rid " +
                                    "AND s.studentId = :sid AND s.exerciseId = :eid",
                            Submission.class)
                    .setParameter("rid", roomId)
                    .setParameter("sid", studentId)
                    .setParameter("eid", exerciseId)
                    .setMaxResults(1)
                    .getResultStream()
                    .findFirst()
                    .orElse(null);
            if (existing == null) {
                em.persist(new Submission(roomId, studentId, exerciseId, answer, score, passed));
            } else {
                existing.update(answer, score, passed);
            }
            return null;
        });

        ProgressService.ProgressSnapshot snapshot = progressService.recalculate(roomId, studentId);
        return new SubmissionResultView(exerciseId, score, maxScore, passed, snapshot.progressPercent());
    }
}
