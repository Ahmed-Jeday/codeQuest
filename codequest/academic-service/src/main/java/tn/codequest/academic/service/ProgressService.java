package tn.codequest.academic.service;

import jakarta.persistence.EntityManager;
import tn.codequest.academic.client.ServiceUnavailableException;
import tn.codequest.academic.client.UserClient;
import tn.codequest.academic.model.Room;
import tn.codequest.academic.model.RoomExercise;
import tn.codequest.academic.model.RoomProgress;
import tn.codequest.academic.model.RoomStudent;
import tn.codequest.academic.model.Submission;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;

public class ProgressService {
    public record ProgressSnapshot(int completedExercises, int totalExercises,
                                   double score, double progressPercent) {}
    public record StudentSubmissionView(Long exerciseId, double score, boolean passed) {}
    public record StudentResultsView(
            Long roomId,
            String roomName,
            Long studentId,
            int completedExercises,
            int totalExercises,
            double score,
            double progressPercent,
            List<StudentSubmissionView> submissions) {}
    public record RoomStudentResultView(
            Long studentId,
            String studentName,
            int completedExercises,
            int totalExercises,
            double score,
            double progressPercent) {}

    private final UserClient userClient;

    public ProgressService(UserClient userClient) {
        this.userClient = userClient;
    }

    /** Recalcule et enregistre la progression d'un étudiant dans une salle. */
    public ProgressSnapshot recalculate(Long roomId, Long studentId) {
        return JpaUtil.inTx(em -> computeAndSave(em, roomId, studentId));
    }

    private ProgressSnapshot computeAndSave(EntityManager em, Long roomId, Long studentId) {
        List<RoomExercise> roomExercises = em.createQuery(
                        "SELECT re FROM RoomExercise re WHERE re.roomId = :rid", RoomExercise.class)
                .setParameter("rid", roomId)
                .getResultList();

        Map<Long, Integer> pointsByExercise = new HashMap<>();
        double maxPoints = 0.0;
        for (RoomExercise re : roomExercises) {
            int points = re.getPoints() != null ? re.getPoints() : 0;
            pointsByExercise.put(re.getExerciseId(), points);
            maxPoints += points;
        }
        int totalExercises = roomExercises.size();

        List<Submission> submissions = em.createQuery(
                        "SELECT s FROM Submission s WHERE s.roomId = :rid AND s.studentId = :sid",
                        Submission.class)
                .setParameter("rid", roomId)
                .setParameter("sid", studentId)
                .getResultList();

        int completed = 0;
        double obtained = 0.0;
        for (Submission s : submissions) {
            if (!pointsByExercise.containsKey(s.getExerciseId())) continue;
            if (s.isPassed()) {
                completed++;
                obtained += s.getScore() != null ? s.getScore() : 0.0;
            }
        }

        double progressPercent = totalExercises > 0 ? round2(completed * 100.0 / totalExercises) : 0.0;
        double score = maxPoints > 0 ? round2(obtained / maxPoints * 100.0) : 0.0;

        RoomProgress progress = em.createQuery(
                        "SELECT p FROM RoomProgress p WHERE p.roomId = :rid AND p.studentId = :sid",
                        RoomProgress.class)
                .setParameter("rid", roomId)
                .setParameter("sid", studentId)
                .setMaxResults(1)
                .getResultStream()
                .findFirst()
                .orElse(null);
        if (progress == null) {
            progress = new RoomProgress(roomId, studentId, completed, totalExercises, score, progressPercent);
            em.persist(progress);
        } else {
            progress.update(completed, totalExercises, score, progressPercent);
        }
        return new ProgressSnapshot(completed, totalExercises, score, progressPercent);
    }

    /** Résultats d'un étudiant dans une salle. */
    public StudentResultsView getStudentResults(Long roomId, Long studentId) {
        if (roomId == null || studentId == null) {
            throw new IllegalArgumentException("roomId et studentId sont obligatoires");
        }
        Room room = requireRoom(roomId);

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

        ProgressSnapshot snapshot = recalculate(roomId, studentId);
        List<StudentSubmissionView> submissions = JpaUtil.read(em -> {
            List<Submission> rows = em.createQuery(
                            "SELECT s FROM Submission s WHERE s.roomId = :rid AND s.studentId = :sid " +
                                    "ORDER BY s.exerciseId",
                            Submission.class)
                    .setParameter("rid", roomId)
                    .setParameter("sid", studentId)
                    .getResultList();
            List<StudentSubmissionView> views = new ArrayList<>();
            for (Submission s : rows) {
                views.add(new StudentSubmissionView(
                        s.getExerciseId(),
                        s.getScore() != null ? s.getScore() : 0.0,
                        s.isPassed()));
            }
            return views;
        });

        return new StudentResultsView(
                room.getId(),
                room.getName(),
                studentId,
                snapshot.completedExercises(),
                snapshot.totalExercises(),
                snapshot.score(),
                snapshot.progressPercent(),
                submissions);
    }

    /** Résultats de tous les étudiants d'une salle (vue professeur). */
    public List<RoomStudentResultView> getRoomResults(Long roomId) {
        if (roomId == null) {
            throw new IllegalArgumentException("roomId est obligatoire");
        }
        requireRoom(roomId);

        List<Long> studentIds = JpaUtil.read(em -> {
            List<RoomStudent> students = em.createQuery(
                            "SELECT rs FROM RoomStudent rs WHERE rs.roomId = :rid ORDER BY rs.id",
                            RoomStudent.class)
                    .setParameter("rid", roomId)
                    .getResultList();
            List<Long> ids = new ArrayList<>();
            for (RoomStudent rs : students) {
                ids.add(rs.getStudentId());
            }
            return ids;
        });

        List<RoomStudentResultView> results = new ArrayList<>();
        for (Long studentId : studentIds) {
            ProgressSnapshot snapshot = recalculate(roomId, studentId);
            String studentName = resolveStudentName(studentId);
            results.add(new RoomStudentResultView(
                    studentId,
                    studentName,
                    snapshot.completedExercises(),
                    snapshot.totalExercises(),
                    snapshot.score(),
                    snapshot.progressPercent()));
        }
        return results;
    }

    private String resolveStudentName(Long studentId) {
        try {
            UserClient.UserDto user = userClient.getUser(studentId);
            return user != null ? user.name() : null;
        } catch (ServiceUnavailableException e) {
            // La progression reste consultable même si user-service est momentanément indisponible.
            return null;
        }
    }

    private static Room requireRoom(Long roomId) {
        Room room = JpaUtil.read(em -> em.find(Room.class, roomId));
        if (room == null) {
            throw new NoSuchElementException("Salle introuvable : " + roomId);
        }
        return room;
    }

    private static double round2(double value) {
        return Math.round(value * 100.0) / 100.0;
    }
}
