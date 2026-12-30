package tn.codequest.assessment.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "submissions")
public class Submission {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "exercise_id", nullable = false)
    private Long exerciseId;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String code;

    @Column(nullable = false)
    private boolean passed;

    @Column(columnDefinition = "TEXT")
    private String message;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    protected Submission() {}

    public Submission(Long userId, Long exerciseId, String code, boolean passed, String message) {
        this.userId = userId;
        this.exerciseId = exerciseId;
        this.code = code;
        this.passed = passed;
        this.message = message;
        this.createdAt = Instant.now();
    }

    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public Long getExerciseId() { return exerciseId; }
    public String getCode() { return code; }
    public boolean isPassed() { return passed; }
    public String getMessage() { return message; }
    public Instant getCreatedAt() { return createdAt; }
}
