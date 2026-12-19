import { useMemo, useState } from "react";
import { Plus, Search, Star } from "lucide-react";
import { money, pick } from "../lib/money";

function Skeleton() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      <div className="aspect-square rounded-2xl bg-line" />
      <div className="mt-3 h-4 w-2/3 rounded bg-line" />
      <div className="mt-2 h-4 w-1/4 rounded bg-line" />
    </div>
  );
}

export default function ProductGrid({ products = [], loading, onAdd }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => ["All", ...new Set(products.map((p) => p.category).filter(Boolean))], [products]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) => (category === "All" || p.category === category) && (!q || String(pick(p, "name", "title")).toLowerCase().includes(q))
    );
  }, [products, category, query]);

  return (
    <section id="shop" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 md:py-24" aria-busy={loading}>
      <h2 className="text-3xl font-bold sm:text-4xl">Shop the catalog</h2>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium ${category === c ? "border-ink bg-night text-white" : "border-line bg-surface hover:border-ink"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="relative block sm:w-64">
          <span className="sr-only">Search products</span>
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products"
            className="w-full rounded-full border border-line bg-surface py-2 pl-10 pr-4 text-sm outline-none focus:border-brand"
          />
        </label>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {loading && Array.from({ length: 8 }, (_, i) => <Skeleton key={i} />)}

        {!loading && visible.map((p) => {
          const name = pick(p, "name", "title");
          const image = pick(p, "image", "imageUrl", "thumbnail");
          const soldOut = p.stock != null && p.stock <= 0;
          const discount = p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
          const showTag = p.tag && p.tag !== "Sold out";
          return (
            <article key={p.id} className="group flex flex-col">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-brand-soft">
                <div className="absolute inset-0 grid place-items-center font-display text-5xl font-bold text-brand/40" aria-hidden="true">
                  {String(name ?? "?").charAt(0)}
                </div>
                {image && (
                  <img
                    src={image}
                    alt={name}
                    loading="lazy"
                    onError={(e) => { e.currentTarget.style.display = "none"; }}
                    className={`absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105 ${soldOut ? "opacity-50 grayscale" : ""}`}
                  />
                )}
                {soldOut ? (
                  <span className="absolute left-3 top-3 rounded-full bg-night px-3 py-1 text-xs font-medium text-white">Sold out</span>
                ) : (
                  showTag && <span className="absolute left-3 top-3 rounded-full bg-surface px-3 py-1 text-xs font-medium">{p.tag}</span>
                )}
                <button
                  onClick={() => onAdd(p)}
                  disabled={soldOut}
                  aria-label={soldOut ? `${name} is sold out` : `Add ${name} to cart`}
                  className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-night text-white shadow-md hover:bg-brand disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-night"
                >
                  <Plus size={20} />
                </button>
              </div>

              <h3 className="mt-3 text-base font-bold leading-snug">{name}</h3>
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
            </article>
          );
        })}
      </div>

      {!loading && visible.length === 0 && (
        <p className="mt-10 rounded-2xl border border-dashed border-line p-10 text-center text-muted">
          No products match your filters. Clear the search or pick another category.
        </p>
      )}
    </section>
  );
}
