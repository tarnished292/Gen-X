import { ShoppingBag, Sparkles } from "lucide-react";

export default function Navbar({ cartCount, onOpenCart, onOpenChat }) {
  return (
    <header className="sticky top-0 z-40 bg-[#faf9f6]/95 backdrop-blur border-b border-black/5">
      <nav className="max-w-7xl mx-auto px-5 md:px-10 h-20 flex items-center justify-between">
        <a href="#" className="text-2xl font-black tracking-tight">
          sajilo<span className="text-[#8975db]">.</span>
        </a>

        <div className="hidden md:flex items-center gap-9 text-sm text-gray-600">
          <a href="#shop" className="hover:text-black">Shop all</a>
          <a href="#shop" className="hover:text-black">Collections</a>
          <a href="#about" className="hover:text-black">About us</a>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenCart}
            className="relative p-3 hover:bg-black/5 rounded-full"
            aria-label="Open cart"
          >
            <ShoppingBag size={21} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-[#8975db] text-white rounded-full w-5 h-5 text-[10px] flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenChat}
            className="hidden sm:flex items-center gap-2 bg-[#8975db] text-white px-4 py-2.5 rounded-full text-sm font-medium hover:bg-[#7762c7]"
          >
            <Sparkles size={16} />
            Ask Sajilo AI
          </button>
        </div>
      </nav>
    </header>
  );
}
