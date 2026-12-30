package tn.codequest.certificate.ws;

import jakarta.jws.WebMethod;
import jakarta.jws.WebParam;
import jakarta.jws.WebResult;
import jakarta.jws.WebService;
import tn.codequest.certificate.dto.CertificatDto;
import tn.codequest.certificate.dto.DemandeCertificat;
import tn.codequest.certificate.fault.CertificatIntrouvableFault;
import tn.codequest.certificate.fault.DemandeInvalideFault;
import tn.codequest.certificate.fault.ScoreInsuffisantFault;
import tn.codequest.certificate.service.CertificateService;

@WebService(
    serviceName = "CertificateService",
    portName = "CertificatePort",
    targetNamespace = "http://certificate.codequest.tn/"
)
public class CertificateWebService {
    private final CertificateService service = new CertificateService();

    @WebMethod(operationName = "genererCertificat")
    @WebResult(name = "certificateId")
    public String genererCertificat(@WebParam(name = "demande") DemandeCertificat demande)
            throws DemandeInvalideFault, ScoreInsuffisantFault {
        return service.genererCertificat(demande);
    }

    @WebMethod(operationName = "consulterCertificat")
    @WebResult(name = "certificat")
    public CertificatDto consulterCertificat(@WebParam(name = "certificateId") String certificateId)
            throws DemandeInvalideFault, CertificatIntrouvableFault {
        return service.consulterCertificat(certificateId);
    }

    @WebMethod(operationName = "verifierCertificat")
    @WebResult(name = "valide")
    public boolean verifierCertificat(@WebParam(name = "certificateId") String certificateId) {
        return service.verifierCertificat(certificateId);
    }
}
