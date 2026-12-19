import { useEffect, useMemo, useState, useCallback } from "react";

const KEY = "genx-cart";

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function useCart() {
  const [cart, setCart] = useState(load);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* storage unavailable */ }
  }, [cart]);

  const addToCart = useCallback((product) => {
    if (product.stock != null && product.stock <= 0) return;
    setCart((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) {
        if (product.stock != null && found.quantity >= product.stock) return prev;
        return prev.map((i) => (i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      const { id, name, price, image, stock, category } = product;
      return [...prev, { id, name, price, image, stock, category, quantity: 1 }];
    });
  }, []);

  // delta is +1 or -1; an item reaching 0 is removed, and quantity never exceeds stock
  const updateQuantity = useCallback((id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.id !== id) return i;
          const next = i.quantity + delta;
          return { ...i, quantity: i.stock != null ? Math.min(next, i.stock) : next };
        })
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = useMemo(() => cart.reduce((n, i) => n + i.quantity, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((n, i) => n + i.price * i.quantity, 0), [cart]);

  return { cart, cartOpen, setCartOpen, addToCart, updateQuantity, clearCart, cartCount, cartTotal };
}
