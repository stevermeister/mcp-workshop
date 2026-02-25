import { App } from "@modelcontextprotocol/ext-apps";

const menu = [
  { id: 1, name: "Margherita", price: 8.99 },
  { id: 2, name: "Pepperoni", price: 10.99 },
  { id: 3, name: "BBQ Chicken", price: 12.99 },
];

document.getElementById("menu")!.innerHTML = menu
  .map(
    (p) =>
      `<label><input type="radio" name="pizza" value="${p.id}" /> ${p.name} — €${p.price}</label>`,
  )
  .join("<br/>");

const app = new App({ name: "Pizza Order App", version: "1.0.0" });

// Set up tool result handler BEFORE connect
app.ontoolresult = (result) => {
  const text = result.content?.find((c: any) => c.type === "text")?.text ?? "";
  try {
    const data = JSON.parse(text);
    document.getElementById("result")!.textContent =
      `✅ Order #${data.orderId} confirmed! ETA: ${data.eta}`;
  } catch {
    document.getElementById("result")!.textContent = "✅ " + text;
  }
};

document.getElementById("form")!.addEventListener("submit", async (e) => {
  e.preventDefault();
  const pizza_id = Number(
    (document.querySelector('input[name="pizza"]:checked') as HTMLInputElement)
      ?.value,
  );
  const customer_name = (document.getElementById("name") as HTMLInputElement)
    .value;
  const address = (document.getElementById("address") as HTMLInputElement)
    .value;

  document.getElementById("result")!.textContent = "⏳ Placing order...";

  const result = await app.callServerTool({
    name: "place_order",
    arguments: { pizza_id, customer_name, address },
  });

  const text =
    result.content?.find((c: any) => c.type === "text")?.text ?? "";
  try {
    const data = JSON.parse(text);
    document.getElementById("result")!.textContent =
      `✅ Order #${data.orderId} confirmed! ETA: ${data.eta}`;
  } catch {
    document.getElementById("result")!.textContent = "✅ " + text;
  }
});

app.connect();