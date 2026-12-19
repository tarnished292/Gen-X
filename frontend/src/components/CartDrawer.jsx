import { useEffect } from "react";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { money, pick } from "../lib/money";

export default function CartDrawer({ open, onClose, cart = [], cartCount, cartTotal, onUpdateQuantity, onCheckout, checkingOut }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div onClick={onClose} className={`absolute inset-0 bg-black/50 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} />
      <aside
        role="dialog"
        aria-label="Your cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-surface shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <header className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-xl font-bold">Your cart ({cartCount})</h2>
          <button onClick={onClose} aria-label="Close cart" className="grid h-9 w-9 place-items-center rounded-full hover:bg-paper">
            <X size={20} />
          </button>
        </header>

        {cart.length === 0 ? (
          <div className="grid flex-1 place-items-center px-8 text-center">
            <div>
              <ShoppingBag size={36} className="mx-auto text-line" aria-hidden="true" />
              <p className="mt-4 font-medium">Your cart is empty</p>
              <p className="mt-1 text-sm text-muted">Add a product from the catalog and it will show up here.</p>
              <button onClick={onClose} className="mt-6 rounded-full bg-night px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-deep">
                Keep shopping
              </button>
            </div>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
              {cart.map((item) => {
                const name = pick(item, "name", "title");
                const image = pick(item, "image", "imageUrl", "thumbnail");
                return (
                  <li key={item.id} className="flex gap-4 py-5">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-brand-soft">
                      {image && <img src={image} alt="" className="h-full w-full object-cover" />}
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <p className="font-medium leading-snug">{name}</p>
                        <p className="text-sm text-muted">{money(item.price)}</p>
                      </div>
                      <div className="flex w-fit items-center rounded-full border border-line">
                        <button onClick={() => onUpdateQuantity(item.id, -1)} aria-label={`Decrease quantity of ${name}`} className="grid h-8 w-8 place-items-center rounded-full hover:bg-paper">
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-medium" aria-live="polite">{item.quantity}</span>
                        <button onClick={() => onUpdateQuantity(item.id, 1)} aria-label={`Increase quantity of ${name}`} className="grid h-8 w-8 place-items-center rounded-full hover:bg-paper">
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                    <p className="font-medium">{money(item.price * item.quantity)}</p>
                  </li>
                );
              })}
            </ul>
            <footer className="border-t border-line p-5">
              <div className="flex items-center justify-between text-lg font-bold">
                <span>Total</span><span>{money(cartTotal)}</span>
              </div>
              <p className="mt-1 text-xs text-muted">Delivery is calculated at checkout.</p>
              <button
                onClick={onCheckout}
                disabled={checkingOut}
                className="mt-4 w-full rounded-full bg-brand py-3.5 font-medium text-white hover:bg-brand-deep disabled:opacity-60"
              >
                {checkingOut ? "Placing order..." : "Place order"}
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
