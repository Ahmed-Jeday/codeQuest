package tn.codequest.certificate.fault;

import jakarta.xml.ws.WebFault;

@WebFault(name = "ScoreInsuffisantFault", targetNamespace = "http://certificate.codequest.tn/")
public class ScoreInsuffisantFault extends Exception {
    private final String faultInfo;

    public ScoreInsuffisantFault(String message) {
        super(message);
        this.faultInfo = message;
    }

    public ScoreInsuffisantFault(String message, String faultInfo) {
        super(message);
        this.faultInfo = faultInfo;
    }

    public String getFaultInfo() {
        return faultInfo;
    }
}
