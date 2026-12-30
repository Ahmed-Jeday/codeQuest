package tn.codequest.progress.model;

import jakarta.persistence.*;

@Entity
@Table(name = "certificate_requests")
public class CertificateRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "enrollment_id", unique = true, nullable = false)
    private Long enrollmentId;

    @Column(nullable = false, length = 32)
    private String status;

    @Column(name = "certificate_id", length = 128)
    private String certificateId;

    @Column(name = "error_message", length = 500)
    private String errorMessage;

    protected CertificateRequest() {}

    public CertificateRequest(Long enrollmentId) {
        this.enrollmentId = enrollmentId;
        this.status = "PENDING";
    }

    public Long getId() { return id; }
    public Long getEnrollmentId() { return enrollmentId; }
    public String getStatus() { return status; }
    public String getCertificateId() { return certificateId; }
    public String getErrorMessage() { return errorMessage; }

    public void markGenerated(String certificateId) {
        this.status = "GENERATED";
        this.certificateId = certificateId;
        this.errorMessage = null;
    }

    public void markFailed(String errorMessage) {
        this.status = "FAILED";
        this.errorMessage = errorMessage;
    }

    public void markPending() {
        this.status = "PENDING";
        this.errorMessage = null;
    }
}
