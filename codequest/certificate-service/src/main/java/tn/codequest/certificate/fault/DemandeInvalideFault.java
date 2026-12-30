package tn.codequest.certificate.fault;

import jakarta.xml.ws.WebFault;

@WebFault(name = "DemandeInvalideFault", targetNamespace = "http://certificate.codequest.tn/")
public class DemandeInvalideFault extends Exception {
    private final String faultInfo;

    public DemandeInvalideFault(String message) {
        super(message);
        this.faultInfo = message;
    }

    public DemandeInvalideFault(String message, String faultInfo) {
        super(message);
        this.faultInfo = faultInfo;
    }

    public String getFaultInfo() {
        return faultInfo;
    }
}
