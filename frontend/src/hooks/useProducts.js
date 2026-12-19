import { useEffect, useState } from "react";
import { products as fallback } from "../data/products";
import { api } from "../services/api";

export function useProducts() {
  const [products, setProducts] = useState(api.enabled ? [] : fallback);
  const [loading, setLoading] = useState(api.enabled);

  useEffect(() => {
    if (!api.enabled) return;
    let cancelled = false;
    api
      .getProducts()
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.products;
        if (!cancelled) setProducts(list?.length ? list : fallback);
      })
      .catch(() => !cancelled && setProducts(fallback)) // backend down: use local catalog
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, []);

  return { products, loading };
}
