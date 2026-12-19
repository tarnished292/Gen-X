import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { categories } from "../data/constants";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products, loading, onAdd }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, category, search]);

  return (
    <section id="shop" className="max-w-7xl mx-auto px-5 md:px-10 py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs text-[#8975db] font-bold tracking-[0.2em] mb-3">
            THE SAJILO COLLECTION
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Find your favourites.
          </h2>
          <p className="text-gray-500 mt-3">
            Thoughtfully selected products for everyday life.
          </p>
        </div>

        <div className="flex items-center bg-white border border-gray-200 rounded-full px-4 py-3 w-full md:w-72">
          <Search size={18} className="text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="ml-3 outline-none text-sm w-full bg-transparent"
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm transition ${
              category === item
                ? "bg-[#25251f] text-white"
                : "bg-white border border-gray-200 text-gray-600 hover:border-gray-500"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-500">Loading products...</div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={onAdd} />
          ))}
        </div>
      )}

      {!loading && filteredProducts.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          No products found. Try another search.
        </div>
      )}
    </section>
  );
}
