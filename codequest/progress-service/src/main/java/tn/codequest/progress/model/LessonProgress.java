package tn.codequest.progress.model;

import jakarta.persistence.*;

@Entity
@Table(
    name = "lesson_progress",
    uniqueConstraints = @UniqueConstraint(columnNames = {"enrollment_id", "lesson_id"})
)
public class LessonProgress {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "enrollment_id", nullable = false)
    private Long enrollmentId;

    @Column(name = "lesson_id", nullable = false)
    private Long lessonId;

    @Column(nullable = false)
    private boolean completed;

    protected LessonProgress() {}

    public LessonProgress(Long enrollmentId, Long lessonId, boolean completed) {
        this.enrollmentId = enrollmentId;
        this.lessonId = lessonId;
        this.completed = completed;
    }

    public Long getId() { return id; }
    public Long getEnrollmentId() { return enrollmentId; }
    public Long getLessonId() { return lessonId; }
    public boolean isCompleted() { return completed; }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }
}
