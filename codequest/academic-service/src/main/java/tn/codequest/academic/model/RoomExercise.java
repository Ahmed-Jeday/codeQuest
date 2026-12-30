package tn.codequest.academic.model;

import jakarta.persistence.*;

@Entity
@Table(name = "room_exercises", uniqueConstraints = {
        @UniqueConstraint(name = "uk_room_exercises", columnNames = {"room_id", "exercise_id"})
})
public class RoomExercise {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "room_id", nullable = false)
    private Long roomId;

    /** Identifiant d'un exercice existant dans course-service (course_db). */
    @Column(name = "exercise_id", nullable = false)
    private Long exerciseId;

    @Column(nullable = false)
    private Integer points;

    @Column(nullable = false)
    private Integer position;

    protected RoomExercise() {}

    public RoomExercise(Long roomId, Long exerciseId, Integer points, Integer position) {
        this.roomId = roomId;
        this.exerciseId = exerciseId;
        this.points = points;
        this.position = position;
    }

    public Long getId() { return id; }
    public Long getRoomId() { return roomId; }
    public Long getExerciseId() { return exerciseId; }
    public Integer getPoints() { return points; }
    public Integer getPosition() { return position; }
}
