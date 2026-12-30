package tn.codequest.user;

import com.sun.net.httpserver.HttpServer;
import tn.codequest.user.resource.RestRouter;
import java.io.IOException;
import java.net.InetSocketAddress;

public class Main {
    public static void main(String[] args) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress(8081), 0);
        server.createContext("/api/users", new RestRouter()::handle);
        server.start();
        System.out.println("user-service : http://localhost:8081");
    }
}
