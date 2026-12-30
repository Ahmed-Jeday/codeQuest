package tn.codequest.academic.service;

import tn.codequest.academic.client.CourseClient;
import tn.codequest.academic.client.ServiceUnavailableException;
import tn.codequest.academic.client.UserClient;
import tn.codequest.academic.model.Room;
import tn.codequest.academic.model.RoomExercise;
import tn.codequest.academic.model.RoomProgress;
import tn.codequest.academic.model.RoomStudent;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Set;
import java.util.concurrent.ThreadLocalRandom;

public class RoomService {
    private static final int DEFAULT_POINTS = 10;

    public record RoomCreatedView(Long id, String name, String code, String status, int exerciseCount) {}
    public record ProfessorRoomView(Long id, String name, String code, String status,
                                    long studentsCount, int exerciseCount) {}
    public record JoinRoomView(Long roomId, String roomName, String message) {}
    public record RoomExerciseView(Long exerciseId, String question, String starterCode,
                                   Integer points, Integer position, String title, String slug) {}
    public record StudentRoomView(Long id, String name, String code, String status,
                                  int completedExercises, int totalExercises,
                                  double score, double progressPercent) {}

    private final UserClient userClient;
    private final CourseClient courseClient;

    public RoomService(UserClient userClient, CourseClient courseClient) {
        this.userClient = userClient;
        this.courseClient = courseClient;
    }

    /** Crée une salle pour un professeur, avec un code unique à 6 chiffres. */
    public RoomCreatedView createRoom(Long professorId, String name, List<Long> exerciseIds) {
        if (professorId == null) {
            throw new IllegalArgumentException("professorId est obligatoire");
        }
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Le nom de la salle est obligatoire");
        }
        if (exerciseIds == null || exerciseIds.isEmpty()) {
            throw new IllegalArgumentException("Au moins un exercice est obligatoire");
        }
        if (exerciseIds.stream().anyMatch(id -> id == null)) {
            throw new IllegalArgumentException("exerciseIds ne doit pas contenir de valeur nulle");
        }

        UserClient.UserDto professor = userClient.getUser(professorId);
        if (professor == null) {
            throw new NoSuchElementException("Utilisateur introuvable : " + professorId);
        }
        if (!"PROFESSOR".equalsIgnoreCase(professor.role())) {
            throw new ForbiddenException("L'utilisateur n'est pas un professeur");
        }

        Set<Long> uniqueIds = new LinkedHashSet<>(exerciseIds);
        if (uniqueIds.size() != exerciseIds.size()) {
            throw new IllegalArgumentException("exerciseIds contient des doublons");
        }
        for (Long exerciseId : exerciseIds) {
            if (courseClient.getExercise(exerciseId) == null) {
                throw new NoSuchElementException("Exercice introuvable : " + exerciseId);
            }
        }

        String trimmedName = name.trim();
        List<Long> orderedIds = new ArrayList<>(uniqueIds);
        return JpaUtil.inTx(em -> {
            String code = generateUniqueCode(em);
            Room room = new Room(trimmedName, professorId, code, "ACTIVE");
            em.persist(room);
            em.flush();

            int position = 1;
            for (Long exerciseId : orderedIds) {
                em.persist(new RoomExercise(room.getId(), exerciseId, DEFAULT_POINTS, position++));
            }
            return new RoomCreatedView(room.getId(), room.getName(), room.getCode(),
                    room.getStatus(), orderedIds.size());
        });
    }

    /** Liste les salles créées par un professeur avec le nombre d'étudiants inscrits. */
    public List<ProfessorRoomView> listProfessorRooms(Long professorId) {
        if (professorId == null) {
            throw new IllegalArgumentException("professorId est obligatoire");
        }
        return JpaUtil.read(em -> {
            List<Room> rooms = em.createQuery(
                            "SELECT r FROM Room r WHERE r.professorId = :pid ORDER BY r.id",
                            Room.class)
                    .setParameter("pid", professorId)
                    .getResultList();
            List<ProfessorRoomView> result = new ArrayList<>();
            for (Room room : rooms) {
                Long count = em.createQuery(
                                "SELECT COUNT(rs) FROM RoomStudent rs WHERE rs.roomId = :rid",
                                Long.class)
                        .setParameter("rid", room.getId())
                        .getSingleResult();
                result.add(new ProfessorRoomView(room.getId(), room.getName(), room.getCode(),
                        room.getStatus(), count != null ? count : 0L,
                        countRoomExercises(em, room.getId())));
            }
            return result;
        });
    }

    /** Inscrit un étudiant à une salle active à partir de son code. */
    public JoinRoomView joinRoom(Long studentId, String code) {
        if (studentId == null) {
            throw new IllegalArgumentException("studentId est obligatoire");
        }
        if (code == null || code.isBlank()) {
            throw new IllegalArgumentException("Le code de la salle est obligatoire");
        }

        UserClient.UserDto student = userClient.getUser(studentId);
        if (student == null) {
            throw new NoSuchElementException("Utilisateur introuvable : " + studentId);
        }
        if (!"STUDENT".equalsIgnoreCase(student.role())) {
            throw new ForbiddenException("L'utilisateur n'est pas un étudiant");
        }

        String trimmedCode = code.trim();
        return JpaUtil.inTx(em -> {
            Room room = em.createQuery(
                            "SELECT r FROM Room r WHERE r.code = :code", Room.class)
                    .setParameter("code", trimmedCode)
                    .setMaxResults(1)
                    .getResultStream()
                    .findFirst()
                    .orElse(null);
            if (room == null) {
                throw new NoSuchElementException("Salle introuvable pour le code : " + trimmedCode);
            }
            if (!room.isActive()) {
                throw new IllegalStateException("La salle est fermée");
            }

            Long existing = em.createQuery(
                            "SELECT COUNT(rs) FROM RoomStudent rs WHERE rs.roomId = :rid AND rs.studentId = :sid",
                            Long.class)
                    .setParameter("rid", room.getId())
                    .setParameter("sid", studentId)
                    .getSingleResult();
            if (existing != null && existing > 0) {
                throw new IllegalStateException("L'étudiant est déjà inscrit dans cette salle");
            }

            em.persist(new RoomStudent(room.getId(), studentId));

            int totalExercises = countRoomExercises(em, room.getId());
            em.persist(new RoomProgress(room.getId(), studentId, 0, totalExercises, 0.0, 0.0));

            return new JoinRoomView(room.getId(), room.getName(), "Salle rejointe avec succès");
        });
    }

    /** Retourne les exercices d'une salle, complétés par les détails de course-service. */
    public List<RoomExerciseView> getRoomExercises(Long roomId) {
        if (roomId == null) {
            throw new IllegalArgumentException("roomId est obligatoire");
        }
        Room room = JpaUtil.read(em -> em.find(Room.class, roomId));
        if (room == null) {
            throw new NoSuchElementException("Salle introuvable : " + roomId);
        }

        List<RoomExercise> roomExercises = JpaUtil.read(em -> em.createQuery(
                        "SELECT re FROM RoomExercise re WHERE re.roomId = :rid ORDER BY re.position, re.id",
                        RoomExercise.class)
                .setParameter("rid", roomId)
                .getResultList());

        List<RoomExerciseView> result = new ArrayList<>();
        for (RoomExercise re : roomExercises) {
            CourseClient.ExerciseDto exercise = courseClient.getExercise(re.getExerciseId());
            if (exercise == null) {
                throw new ServiceUnavailableException(
                        "Exercice introuvable dans course-service : " + re.getExerciseId());
            }
            result.add(new RoomExerciseView(
                    re.getExerciseId(),
                    exercise.question(),
                    exercise.starterCode(),
                    re.getPoints(),
                    re.getPosition(),
                    exercise.title(),
                    exercise.slug()));
        }
        return result;
    }

    /** Liste les salles rejointes par un étudiant, avec sa progression. */
    public List<StudentRoomView> listStudentRooms(Long studentId) {
        if (studentId == null) {
            throw new IllegalArgumentException("studentId est obligatoire");
        }
        return JpaUtil.read(em -> {
            List<RoomStudent> memberships = em.createQuery(
                            "SELECT rs FROM RoomStudent rs WHERE rs.studentId = :sid ORDER BY rs.id",
                            RoomStudent.class)
                    .setParameter("sid", studentId)
                    .getResultList();
            List<StudentRoomView> result = new ArrayList<>();
            for (RoomStudent membership : memberships) {
                Room room = em.find(Room.class, membership.getRoomId());
                if (room == null) continue;
                int total = countRoomExercises(em, room.getId());
                RoomProgress progress = em.createQuery(
                                "SELECT p FROM RoomProgress p WHERE p.roomId = :rid AND p.studentId = :sid",
                                RoomProgress.class)
                        .setParameter("rid", room.getId())
                        .setParameter("sid", studentId)
                        .setMaxResults(1)
                        .getResultStream()
                        .findFirst()
                        .orElse(null);
                int completed = progress != null && progress.getCompletedExercises() != null
                        ? progress.getCompletedExercises() : 0;
                double score = progress != null && progress.getScore() != null
                        ? progress.getScore() : 0.0;
                double progressPercent = progress != null && progress.getProgressPercent() != null
                        ? progress.getProgressPercent() : 0.0;
                result.add(new StudentRoomView(
                        room.getId(), room.getName(), room.getCode(), room.getStatus(),
                        completed, total, score, progressPercent));
            }
            return result;
        });
    }

    /** Retourne la salle ou lève une 404 si elle n'existe pas. */
    public Room requireRoom(Long roomId) {
        if (roomId == null) {
            throw new IllegalArgumentException("roomId est obligatoire");
        }
        Room room = JpaUtil.read(em -> em.find(Room.class, roomId));
        if (room == null) {
            throw new NoSuchElementException("Salle introuvable : " + roomId);
        }
        return room;
    }

    static int countRoomExercises(jakarta.persistence.EntityManager em, Long roomId) {
        Long count = em.createQuery(
                        "SELECT COUNT(re) FROM RoomExercise re WHERE re.roomId = :rid", Long.class)
                .setParameter("rid", roomId)
                .getSingleResult();
        return count != null ? count.intValue() : 0;
    }

    private static String generateUniqueCode(jakarta.persistence.EntityManager em) {
        for (int attempt = 0; attempt < 100; attempt++) {
            String candidate = String.format("%06d",
                    ThreadLocalRandom.current().nextInt(0, 1_000_000));
            Long count = em.createQuery(
                            "SELECT COUNT(r) FROM Room r WHERE r.code = :code", Long.class)
                    .setParameter("code", candidate)
                    .getSingleResult();
            if (count == null || count == 0) {
                return candidate;
            }
        }
        throw new IllegalStateException("Impossible de générer un code de salle unique");
    }
}
