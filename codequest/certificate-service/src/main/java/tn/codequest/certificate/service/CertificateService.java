package tn.codequest.certificate.service;

import jakarta.persistence.EntityManager;
import tn.codequest.certificate.dto.CertificatDto;
import tn.codequest.certificate.dto.DemandeCertificat;
import tn.codequest.certificate.fault.CertificatIntrouvableFault;
import tn.codequest.certificate.fault.DemandeInvalideFault;
import tn.codequest.certificate.fault.ScoreInsuffisantFault;
import tn.codequest.certificate.model.Certificate;

public class CertificateService {
    private static final double MIN_SCORE = 60.0;

    public String genererCertificat(DemandeCertificat demande)
            throws DemandeInvalideFault, ScoreInsuffisantFault {
        if (demande == null
                || demande.getEnrollmentId() == null
                || blank(demande.getNomEtudiant())
                || blank(demande.getTitreCours())
                || demande.getScore() < 0
                || demande.getScore() > 100) {
            throw new DemandeInvalideFault("Demande invalide : champs manquants ou score hors [0, 100]");
        }
        if (demande.getScore() < MIN_SCORE) {
            throw new ScoreInsuffisantFault("Score insuffisant (< 60 %) : " + demande.getScore());
        }

        // Idempotence : si enrollmentId déjà connu, renvoyer le certificat existant
        Certificate existing = JpaUtil.read(em -> findByEnrollmentId(em, demande.getEnrollmentId()));
        if (existing != null) {
            return existing.getCertificateId();
        }

        Certificate created = JpaUtil.inTx(em -> {
            Certificate again = findByEnrollmentId(em, demande.getEnrollmentId());
            if (again != null) {
                return again;
            }
            Certificate cert = new Certificate(
                    demande.getEnrollmentId(),
                    demande.getNomEtudiant().trim(),
                    demande.getTitreCours().trim(),
                    demande.getScore());
            em.persist(cert);
            return cert;
        });
        return created.getCertificateId();
    }

    public CertificatDto consulterCertificat(String certificateId)
            throws DemandeInvalideFault, CertificatIntrouvableFault {
        if (blank(certificateId)) {
            throw new DemandeInvalideFault("certificateId obligatoire");
        }
        Certificate cert = JpaUtil.read(em -> findByCertificateId(em, certificateId.trim()));
        if (cert == null) {
            throw new CertificatIntrouvableFault("Certificat introuvable : " + certificateId);
        }
        return new CertificatDto(
                cert.getCertificateId(),
                cert.getEnrollmentId(),
                cert.getNomEtudiant(),
                cert.getTitreCours(),
                cert.getScore(),
                cert.getIssuedAt().toString());
    }

    public boolean verifierCertificat(String certificateId) {
        if (blank(certificateId)) {
            return false;
        }
        return JpaUtil.read(em -> findByCertificateId(em, certificateId.trim()) != null);
    }

    private Certificate findByEnrollmentId(EntityManager em, Long enrollmentId) {
        return em.createQuery("SELECT c FROM Certificate c WHERE c.enrollmentId = :eid", Certificate.class)
                .setParameter("eid", enrollmentId)
                .getResultStream().findFirst().orElse(null);
    }

    private Certificate findByCertificateId(EntityManager em, String certificateId) {
        return em.createQuery("SELECT c FROM Certificate c WHERE c.certificateId = :cid", Certificate.class)
                .setParameter("cid", certificateId)
                .getResultStream().findFirst().orElse(null);
    }

    private boolean blank(String s) {
        return s == null || s.isBlank();
    }
}
