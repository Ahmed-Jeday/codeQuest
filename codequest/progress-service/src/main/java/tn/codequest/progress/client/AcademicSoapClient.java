package tn.codequest.progress.client;

import java.util.List;

public class AcademicSoapClient {
    public record StudentGrade(Long userId, String studentName, double noteSur20) {}

    private final String endpoint = HttpClientSupport.envOrDefault(
            "ACADEMIC_SOAP_URL", "http://localhost:8086/ws/academic");

    public void publierNotes(String batchId, Long groupId, Long courseId, List<StudentGrade> grades) {
        StringBuilder items = new StringBuilder();
        for (StudentGrade g : grades) {
            items.append("""
                    <note>
                      <userId>%d</userId>
                      <studentName>%s</studentName>
                      <noteSur20>%.2f</noteSur20>
                    </note>
                    """.formatted(g.userId(), HttpClientSupport.escapeXml(g.studentName()), g.noteSur20()));
        }

        String envelope = """
                <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                                  xmlns:acad="http://academic.codequest.tn/">
                  <soapenv:Header/>
                  <soapenv:Body>
                    <acad:publierNotes>
                      <batchId>%s</batchId>
                      <groupId>%d</groupId>
                      <courseId>%d</courseId>
                      <notes>%s</notes>
                    </acad:publierNotes>
                  </soapenv:Body>
                </soapenv:Envelope>
                """.formatted(HttpClientSupport.escapeXml(batchId), groupId, courseId, items);

        HttpClientSupport.postSoap(endpoint, "publierNotes", envelope, "academic-service");
    }
}
