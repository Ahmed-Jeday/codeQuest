package tn.codequest.certificate.dto;

public class CertificatDto {
    private String certificateId;
    private Long enrollmentId;
    private String nomEtudiant;
    private String titreCours;
    private double score;
    private String issuedAt;

    public CertificatDto() {}

    public CertificatDto(String certificateId, Long enrollmentId, String nomEtudiant, String titreCours, double score, String issuedAt) {
        this.certificateId = certificateId;
        this.enrollmentId = enrollmentId;
        this.nomEtudiant = nomEtudiant;
        this.titreCours = titreCours;
        this.score = score;
        this.issuedAt = issuedAt;
    }

    public String getCertificateId() { return certificateId; }
    public void setCertificateId(String certificateId) { this.certificateId = certificateId; }

    public Long getEnrollmentId() { return enrollmentId; }
    public void setEnrollmentId(Long enrollmentId) { this.enrollmentId = enrollmentId; }

    public String getNomEtudiant() { return nomEtudiant; }
    public void setNomEtudiant(String nomEtudiant) { this.nomEtudiant = nomEtudiant; }

    public String getTitreCours() { return titreCours; }
    public void setTitreCours(String titreCours) { this.titreCours = titreCours; }

    public double getScore() { return score; }
    public void setScore(double score) { this.score = score; }

    public String getIssuedAt() { return issuedAt; }
    public void setIssuedAt(String issuedAt) { this.issuedAt = issuedAt; }
}
