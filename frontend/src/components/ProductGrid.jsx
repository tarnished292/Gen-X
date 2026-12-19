import { useCallback, useMemo, useState } from "react";
import { Plus, Search, SlidersHorizontal, Star } from "lucide-react";
import { money, pick } from "../lib/money";
import Reveal from "./Reveal";

const PAGE = 12;
const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
  { value: "discount", label: "Biggest discount" },
];

const off = (p) => (p.oldPrice > p.price ? 1 - p.price / p.oldPrice : 0);
const brandOf = (p) => p.brand ?? String(pick(p, "name", "title") ?? "").split(" ")[0];

function sortProducts(list, sort) {
  const l = [...list];
  if (sort === "price-asc") return l.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return l.sort((a, b) => b.price - a.price);
  if (sort === "rating") return l.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
  if (sort === "discount") return l.sort((a, b) => off(b) - off(a));
  return l;
}

function Skeleton() {
  return (
    <div className="rounded-2xl bg-surface p-3" aria-hidden="true">
      <div className="shimmer aspect-[4/3] rounded-xl" />
      <div className="shimmer mt-4 h-4 w-2/3 rounded" />
      <div className="shimmer mt-3 h-3 w-full rounded" />
      <div className="shimmer mt-2 h-3 w-5/6 rounded" />
    </div>
  );
}

function ProductCard({ p, index, onAdd, onFail }) {
  const [loaded, setLoaded] = useState(false);
  const name = pick(p, "name", "title");
  const image = pick(p, "image", "imageUrl", "thumbnail");
  const soldOut = p.stock != null && p.stock <= 0;
  const pct = Math.round(off(p) * 100);
  const showTag = p.tag && p.tag !== "Sold out";
  const s = p.specs ?? {};
  const rows = [["Processor", s.processor], ["Memory", s.ram], ["Storage", s.storage], ["Display", s.display]].filter(([, v]) => v);

  return (
    <Reveal as="article" delay={(index % 3) * 90} className="group flex flex-col rounded-2xl bg-surface p-3 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-brand-soft">
        <div className="img-reveal absolute inset-0">
          {!loaded && <div className="shimmer absolute inset-0" aria-hidden="true" />}
          <img
            src={image}
            alt={name}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => onFail(p.id)}
            className={`h-full w-full object-cover transition duration-[900ms] ease-out group-hover:scale-105 ${loaded ? "opacity-100" : "opacity-0"} ${soldOut ? "opacity-60 grayscale" : ""}`}
          />
        </div>
        {soldOut ? (
          <span className="absolute left-3 top-3 rounded-full bg-night px-3 py-1 text-xs font-medium text-white">Sold out</span>
        ) : (
          showTag && <span className="absolute left-3 top-3 rounded-full bg-surface px-3 py-1 text-xs font-medium">{p.tag}</span>
        )}
        {pct > 0 && !soldOut && (
          <span className="absolute right-3 top-3 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">-{pct}%</span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <p className="text-xs font-medium uppercase tracking-widest text-brand">{brandOf(p)} · {p.category}</p>
        <h3 className="mt-1.5 font-bold leading-snug">{name}</h3>

        {rows.length > 0 && (
          <dl className="mt-4 space-y-1.5 text-sm">
            {rows.map(([k, v]) => (
              <div key={k} className="flex gap-3">
                <dt className="w-[4.5rem] shrink-0 text-muted">{k}</dt>
                <dd className="min-w-0 truncate" title={v}>{v}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-xl font-bold">{money(p.price)}</p>
              {pct > 0 && <p className="text-sm text-muted line-through">{money(p.oldPrice)}</p>}
            </div>
            <div className="text-right text-sm text-muted">
              {p.rating && (
                <p className="flex items-center justify-end gap-1">
                  <Star size={14} className="fill-amber-400 text-amber-400" aria-hidden="true" />
                  {p.rating}<span className="sr-only"> out of 5</span>
                </p>
              )}
              {!soldOut && p.stock > 0 && p.stock <= 6 && <p className="font-medium text-red-700 dark:text-red-400">Only {p.stock} left</p>}
            </div>
          </div>
          <button
            onClick={() => onAdd(p)}
            disabled={soldOut}
            aria-label={soldOut ? `${name} is sold out` : `Add ${name} to cart`}
            className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-night text-sm font-medium text-white transition hover:bg-brand disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-night"
          >
            {soldOut ? "Sold out" : (<><Plus size={16} aria-hidden="true" /> Add to cart</>)}
          </button>
        </div>
      </div>
    </Reveal>
  );
}

export default function ProductGrid({ products = [], loading, onAdd }) {
  const [category, setCategory] = useState("All");
  const [brands, setBrands] = useState(() => new Set());
  const [maxPrice, setMaxPrice] = useState(null); // null = no limit
  const [inStockOnly, setInStockOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [count, setCount] = useState(PAGE);
  const [showFilters, setShowFilters] = useState(false);
  const [failed, setFailed] = useState(() => new Set());

  // A product whose image can't be loaded is dropped from the shop
  const onFail = useCallback((id) => setFailed((prev) => (prev.has(id) ? prev : new Set(prev).add(id))), []);

  const shown = useMemo(() => products.filter((p) => pick(p, "image", "imageUrl", "thumbnail") && !failed.has(p.id)), [products, failed]);

  const categoryCounts = useMemo(() => {
    const c = {};
    shown.forEach((p) => { if (p.category) c[p.category] = (c[p.category] ?? 0) + 1; });
    return c;
  }, [shown]);
  const brandCounts = useMemo(() => {
    const c = {};
    shown.forEach((p) => { const b = brandOf(p); if (b) c[b] = (c[b] ?? 0) + 1; });
    return c;
  }, [shown]);
  const bounds = useMemo(() => {
    const prices = shown.map((p) => p.price);
    return prices.length ? { min: Math.floor(Math.min(...prices) / 1000) * 1000, max: Math.ceil(Math.max(...prices) / 1000) * 1000 } : { min: 0, max: 0 };
  }, [shown]);
  const cap = maxPrice ?? bounds.max;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = shown.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (brands.size === 0 || brands.has(brandOf(p))) &&
        p.price <= cap &&
        (!inStockOnly || p.stock > 0) &&
        (!q || String(pick(p, "name", "title")).toLowerCase().includes(q))
    );
    return sortProducts(list, sort);
  }, [shown, category, brands, cap, inStockOnly, query, sort]);

  const visible = filtered.slice(0, count);
  const remaining = filtered.length - visible.length;
  const filtersActive = category !== "All" || brands.size > 0 || maxPrice !== null || inStockOnly || query.trim() !== "";

  const reset = () => { setCategory("All"); setBrands(new Set()); setMaxPrice(null); setInStockOnly(false); setQuery(""); setCount(PAGE); };
  const apply = (fn) => (...a) => { fn(...a); setCount(PAGE); };
  const toggleBrand = apply((b) => setBrands((prev) => { const n = new Set(prev); n.has(b) ? n.delete(b) : n.add(b); return n; }));

  const optionBtn = (active) =>
    `flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${active ? "bg-night font-medium text-white" : "hover:bg-brand-soft"}`;

  return (
    <section id="shop" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:py-28" aria-busy={loading}>
      <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand">The collection</p>
          <h2 className="mt-3 text-5xl font-bold sm:text-7xl">Shop all</h2>
        </div>
        <p className="text-muted" aria-live="polite">
          {loading ? "Loading products" : `${filtered.length} ${filtered.length === 1 ? "product" : "products"}`}
        </p>
      </Reveal>

      <div className="mt-12 grid gap-8 lg:grid-cols-[16rem_1fr] lg:gap-10">
        {/* ---------- filters ---------- */}
        <aside aria-label="Filters" className="lg:sticky lg:top-24 lg:self-start">
          <button
            onClick={() => setShowFilters((v) => !v)}
            aria-expanded={showFilters}
            className="flex w-full items-center justify-between rounded-xl bg-surface px-4 py-3 text-sm font-medium lg:hidden"
          >
            <span className="flex items-center gap-2"><SlidersHorizontal size={16} aria-hidden="true" /> Filters</span>
            {filtersActive && <span className="text-brand">Active</span>}
          </button>

          <div className={`${showFilters ? "mt-3 block" : "hidden"} space-y-7 rounded-2xl bg-surface p-5 lg:block`}>
            <label className="relative block">
              <span className="sr-only">Search products</span>
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => apply(setQuery)(e.target.value)}
                placeholder="Search"
                className="w-full rounded-lg bg-paper py-2.5 pl-10 pr-3 text-sm outline-none transition focus:ring-2 focus:ring-brand"
              />
            </label>

            <fieldset>
              <legend className="mb-2 text-xs font-medium uppercase tracking-widest text-muted">Category</legend>
              <div className="space-y-0.5">
                <button onClick={() => apply(setCategory)("All")} aria-pressed={category === "All"} className={optionBtn(category === "All")}>
                  <span>All</span><span className="text-xs opacity-70">{shown.length}</span>
                </button>
                {Object.entries(categoryCounts).map(([c, n]) => (
                  <button key={c} onClick={() => apply(setCategory)(c)} aria-pressed={category === c} className={optionBtn(category === c)}>
                    <span>{c}</span><span className="text-xs opacity-70">{n}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 text-xs font-medium uppercase tracking-widest text-muted">Brand</legend>
              <div className="space-y-0.5">
                {Object.entries(brandCounts).map(([b, n]) => (
                  <label key={b} className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-brand-soft">
                    <input type="checkbox" checked={brands.has(b)} onChange={() => toggleBrand(b)} className="h-4 w-4" style={{ accentColor: "var(--brand)" }} />
                    <span className="flex-1">{b}</span>
                    <span className="text-xs text-muted">{n}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <div className="mb-2 flex items-baseline justify-between">
                <label htmlFor="max-price" className="text-xs font-medium uppercase tracking-widest text-muted">Max price</label>
                <span className="text-sm font-medium">{money(cap)}</span>
              </div>
              <input
                id="max-price"
                type="range"
                min={bounds.min}
                max={bounds.max}
                step={1000}
                value={cap}
                onChange={(e) => apply(setMaxPrice)(Number(e.target.value) >= bounds.max ? null : Number(e.target.value))}
                aria-valuetext={money(cap)}
                className="w-full"
                style={{ accentColor: "var(--brand)" }}
              />
              <div className="flex justify-between text-xs text-muted"><span>{money(bounds.min)}</span><span>{money(bounds.max)}</span></div>
            </div>

            <label className="flex cursor-pointer items-center gap-3 text-sm">
              <input type="checkbox" checked={inStockOnly} onChange={(e) => apply(setInStockOnly)(e.target.checked)} className="h-4 w-4" style={{ accentColor: "var(--brand)" }} />
              In stock only
            </label>

            {filtersActive && (
              <button onClick={reset} className="text-sm font-medium text-brand hover:underline">Reset all filters</button>
            )}
          </div>
        </aside>

        {/* ---------- results ---------- */}
        <div>
          <div className="mb-6 flex items-center justify-end gap-3">
            <label className="flex items-center gap-2 text-sm text-muted">
              Sort by
              <select
                value={sort}
                onChange={(e) => apply(setSort)(e.target.value)}
                className="rounded-lg bg-surface px-3 py-2 text-sm text-ink outline-none transition focus:ring-2 focus:ring-brand"
              >
                {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </label>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {loading && Array.from({ length: 6 }, (_, i) => <Skeleton key={i} />)}
            {!loading && visible.map((p, i) => <ProductCard key={p.id} p={p} index={i} onAdd={onAdd} onFail={onFail} />)}
          </div>

          {!loading && visible.length === 0 && (
            <div className="rounded-2xl bg-surface p-10 text-center">
              <p className="font-medium">No laptops match these filters.</p>
              <button onClick={reset} className="mt-3 text-sm font-medium text-brand hover:underline">Reset all filters</button>
            </div>
          )}

          {remaining > 0 && (
            <div className="mt-12 text-center">
              <button
                onClick={() => setCount((c) => c + PAGE)}
                className="rounded-full bg-night px-8 py-3.5 text-sm font-medium text-white transition hover:bg-brand"
              >
                Show more <span className="opacity-70">({remaining} left)</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}