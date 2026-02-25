import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "pizza-mcp",
  version: "1.0.0",
});

server.registerTool(
  "get_menu",
  {
    description: "Get the Domino's pizza menu",
    inputSchema: {},
  },
  async () => ({
    content: [{
      type: "text",
      text: JSON.stringify({
        pizzas: [
          { id: 1, name: "Margherita", price: 8.99 },
          { id: 2, name: "Pepperoni", price: 10.99 },
          { id: 3, name: "BBQ Chicken", price: 12.99 },
        ],
      }),
    }],
  })
);

server.registerTool(
  "place_order",
  {
    description: "Place a pizza order for delivery",
    inputSchema: {
      pizza_id: z.number().describe("Pizza ID from the menu"),
      customer_name: z.string().describe("Customer full name"),
      address: z.string().describe("Delivery address"),
    },
  },
  async ({ pizza_id, customer_name, address }) => ({
    content: [{
      type: "text",
      text: JSON.stringify({
        orderId: Math.floor(Math.random() * 10000),
        status: "confirmed",
        pizza_id,
        customer_name,
        address,
        eta: "30 minutes",
      }),
    }],
  })
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main();