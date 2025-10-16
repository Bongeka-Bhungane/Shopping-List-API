import { IncomingMessage, ServerResponse } from "http";
import {
  getItems,
  getItemById,
  addItem,
  updateItem,
  deleteItem,
} from "../controllers/items";

//http://localhost:3000/items
export const itemsRoute = async (req: IncomingMessage, res: ServerResponse) => {
  if (req.url?.startsWith("/items")) {
    console.log(req.url, "request url");

    const parts = req.url.split("/");
    console.log(parts, "url parts");

    const id = parts[2] ? parseInt(parts[2]) : undefined;

    if (req.method === "GET" && !id) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(getItems()));
      return;
    }

    if (req.method === "GET" && id) {
      const item = getItemById(id);
      res.writeHead(item ? 200 : 404, { "Content-Type": "application/json" });
      res.end(JSON.stringify(item || { message: "Item not found" }));
      return;
    }

    if (req.method === "POST") {
      let body = "";
      req.on("data", (chunk) => {
        console.log(chunk, "chunk");
        body += chunk.toString();
        console.log(body, "body");
      });

      req.on("end", () => {
        const { name, quantity, status } = JSON.parse(body);
        const newItem = addItem(name, quantity, status);
        res.writeHead(201, { "Content-Type": "application/json" });
        res.end(JSON.stringify(newItem));
      });
      return;
    }

    // PUT /items/:id → update an existing item
    if (req.method === "PUT" && id) {
      if (isNaN(id)) {
        res.writeHead(400, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: "Invalid item ID" }));
        return;
      }
      let body = "";
      req.on("data", (chunk) => {
        body += chunk.toString();
      });
      req.on("end", () => {
        try {
          const { name, quantity, status } = JSON.parse(body);
          // Validate at least one field is provided
          if (
            typeof name === "undefined" &&
            typeof quantity === "undefined" &&
            typeof status === "undefined"
          ) {
            res.writeHead(400, { "content-type": "application/json" });
            res.end(
              JSON.stringify({
                error:
                  "At least one field (name, quantity, status) must be provided",
              })
            );
            return;
          }
          const updatedItem = updateItem(id, { name, quantity, status });
          if (!updatedItem) {
            res.writeHead(404, { "content-type": "application/json" });
            res.end(JSON.stringify({ error: "Item not found" }));
            return;
          }
          res.writeHead(200, { "content-type": "application/json" });
          res.end(JSON.stringify(updatedItem));
        } catch (error) {
          res.writeHead(400, { "content-type": "application/json" });
          res.end(JSON.stringify({ error: "Invalid JSON payload" }));
        }
      });
      return;
    }

    // DELETE /items/:id → Delete an item
    if (req.method === "DELETE" && id) {
      if (isNaN(id)) {
        res.writeHead(400, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: "Invalid item ID" }));
        return;
      }
      const deleted = deleteItem(id);
      if (!deleted) {
        res.writeHead(404, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: "Item not found" }));
        return;
      }
      res.writeHead(204, { "content-type": "application/json" }); // No Content
      res.end();
      return;
    }
  }
};
