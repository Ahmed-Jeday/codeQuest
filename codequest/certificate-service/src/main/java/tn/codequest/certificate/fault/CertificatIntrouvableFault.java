package tn.codequest.certificate.fault;

import jakarta.xml.ws.WebFault;

@WebFault(name = "CertificatIntrouvableFault", targetNamespace = "http://certificate.codequest.tn/")
public class CertificatIntrouvableFault extends Exception {
    private final String faultInfo;

    public CertificatIntrouvableFault(String message) {
        super(message);
        this.faultInfo = message;
    }

    public CertificatIntrouvableFault(String message, String faultInfo) {
        super(message);
        this.faultInfo = faultInfo;
    }

    public String getFaultInfo() {
        return faultInfo;
    }
}
