// Central place for talking to your backend.
// Set VITE_API_URL in .env (e.g. VITE_API_URL=http://localhost:5000/api)
const BASE_URL = import.meta.env.VITE_API_URL || "";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });

  if (!res.ok) {
    throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export const api = {
  enabled: Boolean(BASE_URL),

  // GET /products
  getProducts: () => request("/products"),

  // POST /chat   body: { message, language }   -> { reply }
  sendChatMessage: (message, language) =>
    request("/chat", {
      method: "POST",
      body: JSON.stringify({ message, language }),
    }),

  // POST /orders  body: { items: [{ id, quantity }] }  -> { orderId, ... }
  createOrder: (items) =>
    request("/orders", {
      method: "POST",
      body: JSON.stringify({ items }),
    }),
};
