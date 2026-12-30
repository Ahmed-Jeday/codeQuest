package tn.codequest.certificate;

import jakarta.xml.ws.Endpoint;
import tn.codequest.certificate.ws.CertificateWebService;

public class Main {
    public static void main(String[] args) {
        String host = System.getenv("BIND_HOST");
        if (host == null || host.isBlank()) {
            host = "0.0.0.0";
        }
        String url = "http://" + host + ":8085/ws/certificates";
        Endpoint.publish(url, new CertificateWebService());
        System.out.println("certificate-service : " + url + "?wsdl");
    }
}
