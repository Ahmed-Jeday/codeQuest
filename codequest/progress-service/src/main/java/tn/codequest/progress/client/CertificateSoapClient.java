package tn.codequest.progress.client;

import org.w3c.dom.Document;

import java.util.Locale;

public class CertificateSoapClient {
    private final String endpoint = HttpClientSupport.envOrDefault(
            "CERTIFICATE_SOAP_URL", "http://localhost:8085/ws/certificates");

    public String genererCertificat(Long enrollmentId, String nomEtudiant, String titreCours, double score) {
        String envelope = String.format(Locale.US, """
                <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                                  xmlns:cert="http://certificate.codequest.tn/">
                  <soapenv:Header/>
                  <soapenv:Body>
                    <cert:genererCertificat>
                      <demande>
                        <enrollmentId>%d</enrollmentId>
                        <nomEtudiant>%s</nomEtudiant>
                        <titreCours>%s</titreCours>
                        <score>%.2f</score>
                      </demande>
                    </cert:genererCertificat>
                  </soapenv:Body>
                </soapenv:Envelope>
                """,
                enrollmentId,
                HttpClientSupport.escapeXml(nomEtudiant),
                HttpClientSupport.escapeXml(titreCours),
                score);

        Document doc = HttpClientSupport.postSoap(endpoint, "genererCertificat", envelope, "certificate-service");
        String certId = HttpClientSupport.extractTag(doc, "certificateId");
        if (certId == null || certId.isBlank()) {
            certId = HttpClientSupport.extractTag(doc, "return");
        }
        return certId;
    }
}
