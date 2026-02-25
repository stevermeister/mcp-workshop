import { FastMCP } from "fastmcp";
import { z } from "zod";

const server = new FastMCP({
  name: "pizza-mcp",
  version: "1.0.0",
});

server.addTool({
  name: "get_menu",
  description: "Get the Domino's pizza menu",
  parameters: z.object({}),
  execute: async () => {
    return JSON.stringify({
      pizzas: [
        { id: 1, name: "Margherita", price: 8.99 },
        { id: 2, name: "Pepperoni", price: 10.99 },
        { id: 3, name: "BBQ Chicken", price: 12.99 },
      ],
    });
  },
});

server.addTool({
  name: "place_order",
  description: "Place a pizza order for delivery",
  parameters: z.object({
    pizza_id: z.number().describe("Pizza ID from the menu"),
    customer_name: z.string().describe("Customer full name"),
    address: z.string().describe("Delivery address"),
  }),
  execute: async ({ pizza_id, customer_name, address }) => {
    return JSON.stringify({
      orderId: Math.floor(Math.random() * 10000),
      status: "confirmed",
      pizza_id,
      customer_name,
      address,
      eta: "30 minutes",
    });
  },
});


server.start({ transportType: "stdio" });