import { ShoppingBag, MessageCircle, Sun, Moon } from "lucide-react";

export default function Navbar({ theme, onToggleTheme, cartCount, onOpenCart, onOpenChat }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#" className="font-display text-xl font-bold tracking-tight">Store</a>
        <div className="hidden items-center gap-8 text-sm font-medium text-muted sm:flex">
          <a href="#shop" className="hover:text-ink">Shop</a>
          <a href="#why" className="hover:text-ink">Why us</a>
          <a href="#assistant" className="hover:text-ink">Assistant</a>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="grid h-10 w-10 place-items-center rounded-full hover:bg-brand-soft"
          >
            {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button onClick={onOpenChat} className="flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium hover:bg-brand-soft">
            <MessageCircle size={18} aria-hidden="true" /> <span className="hidden sm:inline">Ask</span>
            <span className="sr-only sm:hidden">Ask the assistant</span>
          </button>
          <button onClick={onOpenCart} className="relative flex h-10 items-center gap-2 rounded-full bg-night px-4 text-sm font-medium text-white hover:bg-brand-deep">
            <ShoppingBag size={18} aria-hidden="true" />
            Cart
            {cartCount > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-xs font-semibold text-[#13151c]">
                {cartCount}<span className="sr-only"> items</span>
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
