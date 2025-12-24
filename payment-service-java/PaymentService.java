import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpServer;
import java.io.OutputStream;
import java.net.InetSocketAddress;

public class PaymentService {

    public static void main(String[] args) throws Exception {
        HttpServer server = HttpServer.create(new InetSocketAddress(5002), 0);

        server.createContext("/status", new PaymentHandler());
        server.setExecutor(null); // default executor
        server.start();

        System.out.println("Payment Service running on port 5002");
    }

    static class PaymentHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) {
            try {
                String path = exchange.getRequestURI().getPath();
                String orderId = path.substring(path.lastIndexOf("/") + 1);

                String response =
                        "{ \"orderId\": \"" + orderId + "\", \"paymentStatus\": \"SUCCESS\" }";

                exchange.sendResponseHeaders(200, response.length());
                OutputStream os = exchange.getResponseBody();
                os.write(response.getBytes());
                os.close();

            } catch (Exception e) {
                e.printStackTrace();
            }
        }
    }
}
