package tn.codequest.academic.model;

import jakarta.persistence.*;

@Entity
@Table(name = "room_progress", uniqueConstraints = {
        @UniqueConstraint(name = "uk_room_progress", columnNames = {"room_id", "student_id"})
})
public class RoomProgress {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "room_id", nullable = false)
    private Long roomId;

    @Column(name = "student_id", nullable = false)
    private Long studentId;

    @Column(name = "completed_exercises", nullable = false)
    private Integer completedExercises;

    @Column(name = "total_exercises", nullable = false)
    private Integer totalExercises;

    @Column(nullable = false)
    private Double score;

    @Column(name = "progress_percent", nullable = false)
    private Double progressPercent;

    protected RoomProgress() {}

    public RoomProgress(Long roomId, Long studentId, Integer completedExercises,
                        Integer totalExercises, Double score, Double progressPercent) {
        this.roomId = roomId;
        this.studentId = studentId;
        this.completedExercises = completedExercises;
        this.totalExercises = totalExercises;
        this.score = score;
        this.progressPercent = progressPercent;
    }

    public void update(Integer completedExercises, Integer totalExercises,
                       Double score, Double progressPercent) {
        this.completedExercises = completedExercises;
        this.totalExercises = totalExercises;
        this.score = score;
        this.progressPercent = progressPercent;
    }

    public Long getId() { return id; }
    public Long getRoomId() { return roomId; }
    public Long getStudentId() { return studentId; }
    public Integer getCompletedExercises() { return completedExercises; }
    public Integer getTotalExercises() { return totalExercises; }
    public Double getScore() { return score; }
    public Double getProgressPercent() { return progressPercent; }
}
