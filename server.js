const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 3000;

// PRODUCTS
const products = [
  { id: 1, name: "Alma", price: 2 },
  { id: 2, name: "Banan", price: 3 },
  { id: 3, name: "Nar", price: 4 }
];

app.get("/api/products", (req, res) => {
  res.json(products);
});

// CONTACT
app.post("/api/contact", (req, res) => {
  res.json({ success: true, message: "Mesaj qəbul edildi" });
});

// ORDERS
let orders = [];

app.post("/api/orders", (req, res) => {
  const order = req.body;
  order.id = Date.now();
  orders.push(order);

  res.json({ success: true, orderId: order.id });
});

app.get("/api/orders", (req, res) => {
  res.json(orders);
});

app.listen(PORT, () => {
  console.log("Server running on " + PORT);
});