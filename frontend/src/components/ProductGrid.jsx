import { useCallback, useMemo, useState } from "react";
import { Plus, Search, Star } from "lucide-react";
import { money, pick } from "../lib/money";
import Reveal from "./Reveal";

function Skeleton() {
  return (
    <div aria-hidden="true">
      <div className="shimmer aspect-[4/5] rounded-3xl" />
      <div className="shimmer mt-3 h-4 w-2/3 rounded" />
      <div className="shimmer mt-2 h-4 w-1/4 rounded" />
    </div>
  );
}

function ProductCard({ p, index, onAdd, onFail }) {
  const [loaded, setLoaded] = useState(false);
  const name = pick(p, "name", "title");
  const image = pick(p, "image", "imageUrl", "thumbnail");
  const soldOut = p.stock != null && p.stock <= 0;
  const discount = p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  const showTag = p.tag && p.tag !== "Sold out";

  return (
    <Reveal as="article" delay={(index % 4) * 90} className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-brand-soft ring-1 ring-line transition duration-500 group-hover:-translate-y-1.5 group-hover:shadow-2xl group-hover:shadow-brand/20">
        {!loaded && <div className="shimmer absolute inset-0" aria-hidden="true" />}
        <img
          src={image}
          alt={name}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => onFail(p.id)}
          className={`absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110 ${loaded ? "opacity-100" : "opacity-0"} ${soldOut ? "opacity-60 grayscale" : ""}`}
        />
        {soldOut ? (
          <span className="absolute left-3 top-3 rounded-full bg-night px-3 py-1 text-xs font-medium text-white">Sold out</span>
        ) : (
          showTag && <span className="absolute left-3 top-3 rounded-full bg-surface/90 px-3 py-1 text-xs font-medium backdrop-blur">{p.tag}</span>
        )}
        <button
          onClick={() => onAdd(p)}
          disabled={soldOut}
          aria-label={soldOut ? `${name} is sold out` : `Add ${name} to cart`}
          className="absolute bottom-3 right-3 grid h-12 w-12 translate-y-2 place-items-center rounded-full bg-night text-white opacity-90 shadow-lg transition duration-300 hover:bg-brand focus-visible:translate-y-0 group-hover:translate-y-0 group-hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-night"
        >
          <Plus size={20} />
        </button>
      </div>

      <h3 className="mt-4 text-base font-bold leading-snug">{name}</h3>
      <p className="text-sm text-muted">{p.category}</p>
      <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
        <span className="font-medium">{money(p.price)}</span>
        {discount > 0 && (
          <>
            <span className="text-sm text-muted line-through">{money(p.oldPrice)}</span>
            <span className="text-sm font-medium text-emerald-700 dark:text-emerald-400">{discount}% off</span>
          </>
        )}
      </div>
      <div className="mt-1 flex items-center gap-3 text-sm text-muted">
        {p.rating && (
          <span className="flex items-center gap-1">
            <Star size={14} className="fill-amber-400 text-amber-400" aria-hidden="true" />
            {p.rating}<span className="sr-only"> out of 5</span>
          </span>
        )}
        {!soldOut && p.stock > 0 && p.stock <= 6 && <span className="text-red-700 dark:text-red-400">Only {p.stock} left</span>}
      </div>
    </Reveal>
  );
}

export default function ProductGrid({ products = [], loading, onAdd }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [failed, setFailed] = useState(() => new Set());

  // A product whose image can't be loaded is dropped from the shop
  const onFail = useCallback((id) => setFailed((prev) => (prev.has(id) ? prev : new Set(prev).add(id))), []);

  const shown = useMemo(
    () => products.filter((p) => pick(p, "image", "imageUrl", "thumbnail") && !failed.has(p.id)),
    [products, failed]
  );
  const categories = useMemo(() => ["All", ...new Set(shown.map((p) => p.category).filter(Boolean))], [shown]);
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return shown.filter((p) => (category === "All" || p.category === category) && (!q || String(pick(p, "name", "title")).toLowerCase().includes(q)));
  }, [shown, category, query]);

  return (
    <section id="shop" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:py-28" aria-busy={loading}>
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand">The collection</p>
        <h2 className="mt-3 text-4xl font-bold sm:text-6xl">Shop the catalog</h2>
      </Reveal>

      <Reveal delay={100} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition ${category === c ? "border-ink bg-night text-white" : "border-line bg-surface hover:border-ink"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="relative block sm:w-72">
          <span className="sr-only">Search products</span>
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products"
            className="w-full rounded-full border border-line bg-surface py-2.5 pl-11 pr-4 text-sm outline-none transition focus:border-brand"
          />
        </label>
      </Reveal>

      <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
        {loading && Array.from({ length: 8 }, (_, i) => <Skeleton key={i} />)}
        {!loading && visible.map((p, i) => <ProductCard key={p.id} p={p} index={i} onAdd={onAdd} onFail={onFail} />)}
      </div>

      {!loading && visible.length === 0 && (
        <p className="mt-10 rounded-3xl border border-dashed border-line p-10 text-center text-muted">
          No products match your filters. Clear the search or pick another category.
        </p>
      )}
    </section>
  );
}
