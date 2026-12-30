package tn.codequest.progress.model;

import jakarta.persistence.*;

@Entity
@Table(
    name = "enrollments",
    uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "course_id"})
)
public class Enrollment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "course_id", nullable = false)
    private Long courseId;

    @Column(nullable = false, length = 32)
    private String status;

    @Column(nullable = false)
    private int xp;

    protected Enrollment() {}

    public Enrollment(Long userId, Long courseId) {
        this.userId = userId;
        this.courseId = courseId;
        this.status = "IN_PROGRESS";
        this.xp = 0;
    }

    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public Long getCourseId() { return courseId; }
    public String getStatus() { return status; }
    public int getXp() { return xp; }

    public boolean isCompleted() {
        return "COMPLETED".equals(status);
    }

    public void markCompleted(int rewardXp) {
        if (!isCompleted()) {
            this.status = "COMPLETED";
            this.xp += Math.max(0, rewardXp);
        }
    }
}
