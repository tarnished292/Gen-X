const BASE = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");


async function request(path, options = {}) {
  let res;

  try {
    res = await fetch(`${BASE}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch (err) {
    console.error("Backend connection failed:", err);
    throw new Error(
      `Cannot connect to backend at ${BASE || "undefined API URL"}`
    );
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    console.error("Backend API error:", res.status, data);
    throw new Error(
      data?.error || `Request failed (${res.status})`
    );
  }

  return data;
}

export const api = {
  enabled: Boolean(BASE),
  getProducts: () => request("/api/products"),
  chat: (payload) => request("/api/chat", { method: "POST", body: JSON.stringify(payload) }),
  createOrder: (items) => request("/api/orders", { method: "POST", body: JSON.stringify({ items }) }),
};
