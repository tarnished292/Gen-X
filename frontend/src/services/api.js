const BASE = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error ?? `Request failed (${res.status})`);
  return data;
}

export const api = {
  enabled: Boolean(BASE),
  getProducts: () => request("/api/products"),
  chat: (payload) => request("/api/chat", { method: "POST", body: JSON.stringify(payload) }),
  createOrder: (items) => request("/api/orders", { method: "POST", body: JSON.stringify({ items }) }),
};
