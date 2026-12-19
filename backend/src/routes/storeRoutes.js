import { Router } from "express";
import { randomBytes } from "node:crypto";
import { products, orders } from "../data/products.js";
import { getReply } from "../services/aiService.js";

const router = Router();

const FREE_DELIVERY_ABOVE = 5000;

// GET /api/products?category=Fashion&search=watch
router.get("/products", (req, res) => {
  const { category, search } = req.query;
  let list = products;

  if (category && category !== "All") {
    list = list.filter((p) => p.category === category);
  }
  if (search) {
    const q = String(search).toLowerCase();
    list = list.filter((p) => p.name.toLowerCase().includes(q));
  }

  res.json(list);
});

// GET /api/products/:id
router.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

// POST /api/chat   body: { message, language }   ->  { reply, source }
router.post("/chat", async (req, res) => {
  const { message, language } = req.body || {};

  if (typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ error: "message is required" });
  }
  if (message.length > 500) {
    return res.status(400).json({ error: "message is too long (max 500 characters)" });
  }

  const result = await getReply({
    message: message.trim(),
    language: language === "ne" ? "ne" : "en",
    products,
  });

  res.json(result);
});

// POST /api/orders   body: { items: [{ id, quantity }] }
router.post("/orders", (req, res) => {
  const { items } = req.body || {};

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "items must be a non-empty array" });
  }

  const lines = [];

  // Validate everything first so a failed order changes no stock.
  for (const item of items) {
    const quantity = Number(item.quantity);
    const product = products.find((p) => p.id === Number(item.id));

    if (!product) {
      return res.status(400).json({ error: `Unknown product id: ${item.id}` });
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ error: `Invalid quantity for ${product.name}` });
    }
    if (quantity > product.stock) {
      return res.status(409).json({
        error: `Only ${product.stock} of ${product.name} left in stock`,
      });
    }
    lines.push({ product, quantity });
  }

  let subtotal = 0;
  const orderItems = lines.map(({ product, quantity }) => {
    product.stock -= quantity;
    const lineTotal = product.price * quantity;
    subtotal += lineTotal;
    return { id: product.id, name: product.name, price: product.price, quantity, lineTotal };
  });

  const order = {
    orderId: "SJ-" + randomBytes(3).toString("hex").toUpperCase(),
    status: "received",
    items: orderItems,
    subtotal,
    freeDelivery: subtotal > FREE_DELIVERY_ABOVE,
    createdAt: new Date().toISOString(),
  };

  orders.set(order.orderId, order);
  res.status(201).json(order);
});

// GET /api/orders/:orderId  (order tracking)
router.get("/orders/:orderId", (req, res) => {
  const order = orders.get(req.params.orderId.toUpperCase());
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json(order);
});

export default router;
