package tn.codequest.academic.model;

import jakarta.persistence.*;

import java.time.Instant;

@Entity
@Table(name = "submissions", uniqueConstraints = {
        @UniqueConstraint(name = "uk_submissions_room_student_exercise",
                columnNames = {"room_id", "student_id", "exercise_id"})
})
public class Submission {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "room_id", nullable = false)
    private Long roomId;

    @Column(name = "student_id", nullable = false)
    private Long studentId;

    @Column(name = "exercise_id", nullable = false)
    private Long exerciseId;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String answer;

    @Column(nullable = false)
    private Double score;

    @Column(nullable = false)
    private Boolean passed;

    @Column(name = "submitted_at", nullable = false)
    private Instant submittedAt;

    protected Submission() {}

    public Submission(Long roomId, Long studentId, Long exerciseId, String answer, Double score, Boolean passed) {
        this.roomId = roomId;
        this.studentId = studentId;
        this.exerciseId = exerciseId;
        this.answer = answer;
        this.score = score;
        this.passed = passed;
        this.submittedAt = Instant.now();
    }

    /** V1 : on conserve uniquement la dernière soumission pour un exercice. */
    public void update(String answer, Double score, Boolean passed) {
        this.answer = answer;
        this.score = score;
        this.passed = passed;
        this.submittedAt = Instant.now();
    }

    public Long getId() { return id; }
    public Long getRoomId() { return roomId; }
    public Long getStudentId() { return studentId; }
    public Long getExerciseId() { return exerciseId; }
    public String getAnswer() { return answer; }
    public Double getScore() { return score; }
    public boolean isPassed() { return Boolean.TRUE.equals(passed); }
    public Instant getSubmittedAt() { return submittedAt; }
}
