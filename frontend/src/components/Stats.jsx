import { useEffect, useMemo, useRef, useState } from "react";
import { money } from "../lib/money";

const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Counts up from 0 to `value` the first time it scrolls into view. */
function CountUp({ value, format = (n) => String(n), decimals = 0 }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) { setN(value); return; }
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / 1400);
        setN(value * (1 - Math.pow(1 - p, 3))); // ease-out
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);

  return <span ref={ref}>{format(Number(n.toFixed(decimals)))}</span>;
}

export default function Stats({ products = [] }) {
  const stats = useMemo(() => {
    if (!products.length) return [];
    const brands = new Set(products.map((p) => String(p.name ?? "").split(" ")[0]).filter(Boolean));
    const inStock = products.filter((p) => p.stock > 0);
    const cheapest = Math.min(...(inStock.length ? inStock : products).map((p) => p.price));
    const rated = products.filter((p) => p.rating);
    const avg = rated.reduce((s, p) => s + p.rating, 0) / (rated.length || 1);
    return [
      { value: products.length, label: "Products in the catalog" },
      { value: brands.size, label: "Brands you can trust" },
      { value: avg, label: "Average customer rating", decimals: 1 },
    ];
  }, [products]);

  if (!stats.length) return null;

  return (
    <section aria-label="Store at a glance" className="mx-auto max-w-6xl px-5 py-16">
      <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4 lg:divide-x lg:divide-line">
        {stats.map((s, i) => (
          <div key={s.label} className={`lg:px-8 ${i === 0 ? "lg:pl-0" : ""}`}>
            <dd className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
              <CountUp value={s.value} format={s.format} decimals={s.decimals} />
            </dd>
            <dt className="mt-2 text-sm text-muted">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}