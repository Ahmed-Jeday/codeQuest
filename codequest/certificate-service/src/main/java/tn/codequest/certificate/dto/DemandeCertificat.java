package tn.codequest.certificate.dto;

public class DemandeCertificat {
    private Long enrollmentId;
    private String nomEtudiant;
    private String titreCours;
    private double score;

    public DemandeCertificat() {}

    public DemandeCertificat(Long enrollmentId, String nomEtudiant, String titreCours, double score) {
        this.enrollmentId = enrollmentId;
        this.nomEtudiant = nomEtudiant;
        this.titreCours = titreCours;
        this.score = score;
    }

    public Long getEnrollmentId() { return enrollmentId; }
    public void setEnrollmentId(Long enrollmentId) { this.enrollmentId = enrollmentId; }

    public String getNomEtudiant() { return nomEtudiant; }
    public void setNomEtudiant(String nomEtudiant) { this.nomEtudiant = nomEtudiant; }

    public String getTitreCours() { return titreCours; }
    public void setTitreCours(String titreCours) { this.titreCours = titreCours; }

    public double getScore() { return score; }
    public void setScore(double score) { this.score = score; }
}
