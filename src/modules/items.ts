import { IncomingMessage, ServerResponse } from "http";
import {
  getItems,
  getItemById,
  addItem,
  updateItem,
  deleteItem,
  badRequest,
  notFound,
} from "../controllers/items";

// http://localhost:3000/items
export const itemsRoute = async (req: IncomingMessage, res: ServerResponse) => {
  if (req.url?.startsWith("/items")) {
    const parts = req.url.split("/");
    const id = parts[2] ? parseInt(parts[2]) : undefined;

    if (req.method === "GET" && !id) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: true, data: getItems(), error: null }));
      return;
    }

    if (req.method === "GET" && id) {
      const item = getItemById(id);
      if (!item) return notFound(res, "Item not found");
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: true, data: item, error: null }));
      return;
    }

    if (req.method === "POST") {
      let body = "";
      req.on("data", (chunk) => {
        body += chunk.toString();
      });

      req.on("end", () => {
        try {
          const { name, quantity, status } = JSON.parse(body);
          if (!name || !quantity || !status) {
            return badRequest(res, "Name, quantity, and status are required");
          }
          const newItem = addItem(name, quantity, status);
          res.writeHead(201, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify({ success: true, data: newItem, error: null })
          );
        } catch {
          badRequest(res, "Invalid JSON payload");
        }
      });
      return;
    }

    // PUT /items/:id → update an existing item
    if (req.method === "PUT" && id) {
      if (isNaN(id)) return badRequest(res, "Invalid item ID");
      let body = "";
      req.on("data", (chunk) => {
        body += chunk.toString();
      });
      req.on("end", () => {
        try {
          const { name, quantity, status } = JSON.parse(body);
          if (
            typeof name === "undefined" &&
            typeof quantity === "undefined" &&
            typeof status === "undefined"
          ) {
            return badRequest(
              res,
              "At least one field (name, quantity, status) must be provided"
            );
          }
          const updatedItem = updateItem(id, { name, quantity, status });
          if (!updatedItem) return notFound(res, "Item not found");
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify({ success: true, data: updatedItem, error: null })
          );
        } catch {
          badRequest(res, "Invalid JSON payload");
        }
      });
      return;
    }

    // DELETE /items/:id → Delete an item
    if (req.method === "DELETE" && id) {
      if (isNaN(id)) return badRequest(res, "Invalid item ID");
      const deleted = deleteItem(id);
      if (!deleted) return notFound(res, "Item not found");
      res.writeHead(204, { "Content-Type": "application/json" });
      res.end();
      return;
    }
  }
};
