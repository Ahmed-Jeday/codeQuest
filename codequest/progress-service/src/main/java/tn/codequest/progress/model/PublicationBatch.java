package tn.codequest.progress.model;

import jakarta.persistence.*;

@Entity
@Table(name = "publication_batches")
public class PublicationBatch {
    @Id
    @Column(name = "batch_id", length = 64)
    private String batchId;

    @Column(name = "group_id", nullable = false)
    private Long groupId;

    @Column(name = "course_id", nullable = false)
    private Long courseId;

    @Column(nullable = false, length = 32)
    private String status;

    @Column(name = "results_json", columnDefinition = "TEXT")
    private String resultsJson;

    @Column(name = "error_message", length = 500)
    private String errorMessage;

    protected PublicationBatch() {}

    public PublicationBatch(String batchId, Long groupId, Long courseId, String resultsJson) {
        this.batchId = batchId;
        this.groupId = groupId;
        this.courseId = courseId;
        this.status = "PUBLICATION_PENDING";
        this.resultsJson = resultsJson;
    }

    public String getBatchId() { return batchId; }
    public Long getGroupId() { return groupId; }
    public Long getCourseId() { return courseId; }
    public String getStatus() { return status; }
    public String getResultsJson() { return resultsJson; }
    public String getErrorMessage() { return errorMessage; }

    public void markPublished() {
        this.status = "PUBLISHED";
        this.errorMessage = null;
    }

    public void markPending() {
        this.status = "PUBLICATION_PENDING";
        this.errorMessage = null;
    }

    public void markError(String errorMessage) {
        this.status = "PUBLICATION_ERROR";
        this.errorMessage = errorMessage;
    }
}
