package tn.codequest.progress.client;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.w3c.dom.Document;
import org.w3c.dom.NodeList;

import javax.xml.parsers.DocumentBuilderFactory;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;

final class HttpClientSupport {
    static final HttpClient HTTP = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(3))
            .build();

    static final ObjectMapper JSON = new ObjectMapper()
            .configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);

    private HttpClientSupport() {}

    static String envOrDefault(String key, String fallback) {
        String val = System.getenv(key);
        return (val == null || val.isBlank()) ? fallback : val;
    }

    static <T> T getJsonOrNull(String url, String serviceName, Class<T> type) {
        HttpRequest req = HttpRequest.newBuilder(URI.create(url))
                .timeout(Duration.ofSeconds(5))
                .GET()
                .build();
        try {
            HttpResponse<String> res = HTTP.send(req, HttpResponse.BodyHandlers.ofString());
            if (res.statusCode() == 404) {
                return null;
            }
            if (res.statusCode() >= 500) {
                throw new ServiceUnavailableException(serviceName + " indisponible (HTTP " + res.statusCode() + ")");
            }
            if (res.statusCode() < 200 || res.statusCode() >= 300) {
                throw new IllegalArgumentException(serviceName + " a renvoyé HTTP " + res.statusCode());
            }
            return JSON.readValue(res.body(), type);
        } catch (IOException e) {
            throw new ServiceUnavailableException(serviceName + " injoignable", e);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new ServiceUnavailableException(serviceName + " interrompu", e);
        }
    }

    static Document postSoap(String url, String soapAction, String envelope, String serviceName) {
        HttpRequest req = HttpRequest.newBuilder(URI.create(url))
                .timeout(Duration.ofSeconds(8))
                .header("Content-Type", "text/xml; charset=utf-8")
                .header("SOAPAction", soapAction)
                .POST(HttpRequest.BodyPublishers.ofString(envelope, StandardCharsets.UTF_8))
                .build();
        try {
            HttpResponse<String> res = HTTP.send(req, HttpResponse.BodyHandlers.ofString());
            if (res.statusCode() >= 502) {
                throw new ServiceUnavailableException(serviceName + " indisponible (HTTP " + res.statusCode() + ")");
            }
            Document doc = parseXml(res.body(), serviceName);
            String fault = extractTag(doc, "faultstring");
            if (fault != null && !fault.isBlank()) {
                throw new SoapFaultException(fault);
            }
            if (res.statusCode() >= 400) {
                throw new SoapFaultException(serviceName + " HTTP " + res.statusCode());
            }
            return doc;
        } catch (IOException e) {
            throw new ServiceUnavailableException(serviceName + " injoignable", e);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new ServiceUnavailableException(serviceName + " interrompu", e);
        }
    }

    static String extractTag(Document doc, String localName) {
        NodeList nodes = doc.getElementsByTagNameNS("*", localName);
        if (nodes.getLength() == 0) {
            nodes = doc.getElementsByTagName(localName);
        }
        return nodes.getLength() > 0 ? nodes.item(0).getTextContent().trim() : null;
    }

    static String escapeXml(String value) {
        if (value == null) return "";
        return value.replace("&", "&amp;")
                .replace("<", "&lt;")
                .replace(">", "&gt;")
                .replace("\"", "&quot;")
                .replace("'", "&apos;");
    }

    private static Document parseXml(String xml, String serviceName) {
        try {
            DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
            factory.setNamespaceAware(true);
            return factory.newDocumentBuilder()
                    .parse(new ByteArrayInputStream(xml.getBytes(StandardCharsets.UTF_8)));
        } catch (Exception e) {
            throw new ServiceUnavailableException("Réponse XML invalide de " + serviceName, e);
        }
    }
}
