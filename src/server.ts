import http, {IncomingMessage, ServerResponse} from "http";
import { itemsRoute } from "./modules/items";

const PORT = 3000;

const requestListener = (req: IncomingMessage, res: ServerResponse) => {
    console.log(req.url, "requested url");
    if (req.url?.startsWith("/items")) {
        itemsRoute(req, res);
    } else {
         res.writeHead(200, { "Content-Type": "application/json" });
         res.end(JSON.stringify({ message: "404 not found" }));
    }
};

const server = http.createServer(requestListener);

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})
