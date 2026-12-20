import { useEffect, useState } from "react";
import { ShoppingBag, MessageCircle, Sun, Moon } from "lucide-react";

export default function Navbar({ theme, onToggleTheme, cartCount, onOpenCart, onOpenChat }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="sticky top-0 z-30 px-3 pt-3">
      <nav
        aria-label="Main"
        className={`mx-auto flex h-14 items-center justify-between rounded-full border px-5 transition-all duration-500 ${
          scrolled ? "max-w-4xl border-line bg-paper/70 shadow-lg backdrop-blur-xl" : "max-w-6xl border-transparent"
        }`}
      >
        <a href="#" className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight">
          <img
            src="/aiconn.jfif"
            alt="Gen-X"
            className="h-8 w-8 shrink-0 rounded-full object-cover ring-1 ring-line"
          />
          <span>Gen-X</span>
        </a>
        <div className="hidden items-center gap-8 text-sm font-medium text-muted sm:flex">
          <a href="#shop" className="hover:text-ink">Shop</a>
          <a href="#how" className="hover:text-ink">How it works</a>
          <a href="#assistant" className="hover:text-ink">Assistant</a>
        </div>
        <div className="flex items-center gap-1.5">
          <button onClick={onToggleTheme} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} className="grid h-10 w-10 place-items-center rounded-full hover:bg-brand-soft">
            {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button onClick={onOpenChat} className="flex h-10 items-center gap-2 rounded-full px-3 text-sm font-medium hover:bg-brand-soft">
            <MessageCircle size={18} aria-hidden="true" />
            <span className="hidden sm:inline">Ask</span>
            <span className="sr-only sm:hidden">Ask the assistant</span>
          </button>
          <button onClick={onOpenCart} className="flex h-10 items-center gap-2 rounded-full bg-night px-4 text-sm font-medium text-white hover:bg-brand-deep">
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