import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import {
  registerAppTool,
  registerAppResource,
  RESOURCE_MIME_TYPE,
} from "@modelcontextprotocol/ext-apps/server";
import cors from "cors";
import express from "express";
import fsPromises from "node:fs/promises";
import path from "node:path";
import { z } from "zod";

const __dirname = path.dirname(new URL(import.meta.url).pathname);
const DIST_DIR = path.join(__dirname, "dist");

const server = new McpServer({
  name: "Pizza MCP App",
  version: "1.0.0",
});

const PIZZA_UI_URI = "ui://pizza/order";

registerAppTool(
  server,
  "order_pizza",
  {
    title: "Order Pizza",
    description: "Show interactive pizza order form",
    inputSchema: {},
    _meta: { ui: { resourceUri: PIZZA_UI_URI } },
  },
  async () => ({
    content: [{ type: "text", text: "Pizza order form opened" }],
  }),
);

server.registerTool(
  "place_order",
  {
    description: "Place a pizza order",
    inputSchema: {
      pizza_id: z.number().describe("Pizza ID from the menu"),
      customer_name: z.string().describe("Customer full name"),
      address: z.string().describe("Delivery address"),
    },
  },
  async ({ pizza_id, customer_name, address }) => ({
    content: [
      {
        type: "text",
        text: JSON.stringify({
          orderId: Math.floor(Math.random() * 10000),
          status: "confirmed",
          pizza_id,
          customer_name,
          address,
          eta: "30 minutes",
        }),
      },
    ],
  }),
);

registerAppResource(
  server,
  PIZZA_UI_URI,
  PIZZA_UI_URI,
  { mimeType: RESOURCE_MIME_TYPE },
  async () => ({
    contents: [
      {
        uri: PIZZA_UI_URI,
        mimeType: RESOURCE_MIME_TYPE,
        text: await fsPromises.readFile(
          path.join(DIST_DIR, "mcp-app.html"),
          "utf-8",
        ),
      },
    ],
  }),
);

const app = express();
app.use(cors());
app.use(express.json());

app.post("/mcp", async (req, res) => {
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  res.on("close", () => transport.close());
  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});

app.listen(3001, () => {
  console.log("🍕 Pizza MCP App listening on http://localhost:3001/mcp");
  console.log("   → ngrok: ngrok http 3001");
});