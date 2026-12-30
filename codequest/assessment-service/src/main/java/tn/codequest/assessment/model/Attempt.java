package tn.codequest.assessment.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "attempts")
public class Attempt {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "quiz_id", nullable = false)
    private Long quizId;

    @Column(nullable = false)
    private double score;

    @Column(nullable = false)
    private boolean passed;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    protected Attempt() {}

    public Attempt(Long userId, Long quizId, double score, boolean passed) {
        this.userId = userId;
        this.quizId = quizId;
        this.score = score;
        this.passed = passed;
        this.createdAt = Instant.now();
    }

    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public Long getQuizId() { return quizId; }
    public double getScore() { return score; }
    public boolean isPassed() { return passed; }
    public Instant getCreatedAt() { return createdAt; }
}
