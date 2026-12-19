import { useEffect, useState } from "react";
import { products as fallbackProducts } from "../data/products";
import { api } from "../services/api";

// Loads products from the backend; falls back to local data if it fails.
export function useProducts() {
  const [products, setProducts] = useState(fallbackProducts);
  const [loading, setLoading] = useState(api.enabled);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!api.enabled) return;

    let cancelled = false;

    api
      .getProducts()
      .then((data) => {
        if (!cancelled) setProducts(Array.isArray(data) ? data : data.products);
      })
      .catch((err) => {
        if (!cancelled) setError(err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { products, loading, error };
}
