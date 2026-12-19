import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { formatPrice } from "../utils/formatPrice";

export default function CartDrawer({
  open,
  onClose,
  cart,
  cartCount,
  cartTotal,
  onUpdateQuantity,
  onCheckout,
  checkingOut,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/40 flex justify-end">
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="p-5 border-b flex items-center justify-between">
          <div>
            <h2 className="font-bold text-xl">Your bag</h2>
            <p className="text-xs text-gray-400 mt-1">{cartCount} items</p>
          </div>
          <button onClick={onClose} aria-label="Close cart">
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <div className="text-center mt-24">
              <ShoppingBag size={42} className="mx-auto text-gray-300" />
              <h3 className="font-semibold mt-4">Your bag is empty</h3>
              <p className="text-sm text-gray-400 mt-2">Find something you love.</p>
              <button
                onClick={onClose}
                className="mt-5 bg-[#25251f] text-white px-6 py-3 rounded-full text-sm"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 object-cover rounded-xl"
                  />
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold">{item.name}</h3>
                    <p className="text-sm font-bold mt-2">{formatPrice(item.price)}</p>

                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="border rounded-md p-1"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="text-sm">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        disabled={item.quantity >= item.stock}
                        className="border rounded-md p-1 disabled:opacity-40"
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 border-t">
            <div className="flex justify-between font-bold mb-5">
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <button
              onClick={onCheckout}
              disabled={checkingOut}
              className="w-full bg-[#8975db] text-white py-4 rounded-xl font-semibold disabled:opacity-60"
            >
              {checkingOut ? "Placing order..." : "Proceed to checkout"}
            </button>
            <p className="text-center text-[11px] text-gray-400 mt-3">
              eSewa · Khalti · Cash on Delivery
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
