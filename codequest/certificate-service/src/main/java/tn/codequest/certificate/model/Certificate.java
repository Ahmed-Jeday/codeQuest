package tn.codequest.certificate.model;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "certificates")
public class Certificate {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "certificate_id", unique = true, nullable = false, length = 64)
    private String certificateId;

    @Column(name = "enrollment_id", unique = true, nullable = false)
    private Long enrollmentId;

    @Column(name = "nom_etudiant", nullable = false)
    private String nomEtudiant;

    @Column(name = "titre_cours", nullable = false)
    private String titreCours;

    @Column(nullable = false)
    private double score;

    @Column(name = "issued_at", nullable = false)
    private Instant issuedAt;

    protected Certificate() {}

    public Certificate(Long enrollmentId, String nomEtudiant, String titreCours, double score) {
        this.certificateId = UUID.randomUUID().toString();
        this.enrollmentId = enrollmentId;
        this.nomEtudiant = nomEtudiant;
        this.titreCours = titreCours;
        this.score = score;
        this.issuedAt = Instant.now();
    }

    public Long getId() { return id; }
    public String getCertificateId() { return certificateId; }
    public Long getEnrollmentId() { return enrollmentId; }
    public String getNomEtudiant() { return nomEtudiant; }
    public String getTitreCours() { return titreCours; }
    public double getScore() { return score; }
    public Instant getIssuedAt() { return issuedAt; }
}
