import { Plus, Star } from "lucide-react";
import { formatPrice } from "../utils/formatPrice";

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="group">
      <div className="relative overflow-hidden rounded-2xl bg-[#eeece7] aspect-[4/5]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />

        <span className="absolute top-3 left-3 bg-white/95 px-3 py-1.5 rounded-full text-[10px] font-bold">
          {product.tag}
        </span>

        <button
          onClick={() => onAdd(product)}
          disabled={product.stock === 0}
          className="absolute bottom-3 right-3 bg-white text-black p-3 rounded-full shadow-md hover:bg-[#8975db] hover:text-white disabled:opacity-50 transition"
          aria-label={`Add ${product.name} to cart`}
        >
          <Plus size={19} />
        </button>

        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <span className="bg-white px-4 py-2 rounded-full text-xs font-bold">
              Out of stock
            </span>
          </div>
        )}
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] uppercase tracking-widest text-gray-400">
            {product.category}
          </p>
          <span className="flex items-center gap-1 text-xs">
            <Star size={12} className="fill-amber-400 text-amber-400" />
            {product.rating}
          </span>
        </div>

        <h3 className="font-semibold text-sm md:text-base mt-2">{product.name}</h3>

        <div className="flex flex-wrap gap-2 items-center mt-2">
          <span className="font-bold text-sm">{formatPrice(product.price)}</span>
          <span className="text-xs text-gray-400 line-through">
            {formatPrice(product.oldPrice)}
          </span>
        </div>

        <p
          className={`text-[11px] mt-2 ${
            product.stock > 0 ? "text-emerald-600" : "text-red-500"
          }`}
        >
          {product.stock > 0 ? `${product.stock} available` : "Currently unavailable"}
        </p>
      </div>
    </article>
  );
}
