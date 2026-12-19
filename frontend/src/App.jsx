import { useEffect, useState, useCallback } from "react";
import { MessageCircle } from "lucide-react";

import AnnouncementBar from "./components/AnnouncementBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import ProductGrid from "./components/ProductGrid";
import AIBanner from "./components/AIBanner";
import Footer from "./components/Footer";
import ChatWidget from "./components/ChatWidget";
import CartDrawer from "./components/CartDrawer";
import Toast from "./components/Toast";
import Stats from "./components/Stats";
import HowItWorks from "./components/HowItWorks";
import ScrollProgress from "./components/ScrollProgress";

import { useProducts } from "./hooks/useProducts";
import { useCart } from "./hooks/useCart";
import { useTheme } from "./hooks/useTheme";
import { useScrollVars } from "./hooks/useScroll";
import { useChat } from "./hooks/useChat";
import { api } from "./services/api";

function App() {
  const { products, loading } = useProducts();
  const cartState = useCart();
  const chat = useChat(products);
  const { theme, toggleTheme } = useTheme();
  useScrollVars();
  const [checkingOut, setCheckingOut] = useState(false);
  const [toast, setToast] = useState(null);

  const notify = useCallback((text, tone = "info") => setToast({ text, tone, id: Date.now() }), []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  // Lock page scroll while the cart is open
  useEffect(() => {
    document.body.style.overflow = cartState.cartOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [cartState.cartOpen]);

  const openChat = () => chat.setChatOpen(true);

  function handleAdd(product) {
    cartState.addToCart(product);
    notify(`${product.name ?? product.title ?? "Item"} added to your cart`, "success");
  }

  async function handleCheckout() {
    if (!api.enabled) {
      notify("Checkout is in demo mode. Set VITE_API_URL to connect your order API.", "info");
      return;
    }
    setCheckingOut(true);
    try {
      const items = cartState.cart.map((i) => ({ id: i.id, quantity: i.quantity }));
      const order = await api.createOrder(items);
      notify(order.orderId ? `Order placed. Order ID: ${order.orderId}` : "Order placed.", "success");
      cartState.clearCart();
      cartState.setCartOpen(false);
    } catch {
      notify("We couldn't place your order. Check your connection and try again.", "error");
    } finally {
      setCheckingOut(false);
    }
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a href="#shop" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-md focus:bg-night focus:px-3 focus:py-2 focus:text-white">
        Skip to products
      </a>
      <ScrollProgress />
      <AnnouncementBar />
      <Navbar theme={theme} onToggleTheme={toggleTheme} cartCount={cartState.cartCount} onOpenCart={() => cartState.setCartOpen(true)} onOpenChat={openChat} />

      <main>
        <Hero onOpenChat={openChat} />
        <Stats products={products} />
        <Benefits />
        <HowItWorks />
        <ProductGrid products={products} loading={loading} onAdd={handleAdd} />
        <AIBanner onOpenChat={openChat} />
      </main>
      <Footer />

      {!chat.chatOpen && (
        <button
          onClick={openChat}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-brand px-5 py-3.5 font-medium text-white shadow-lg transition hover:bg-brand-deep"
        >
          <MessageCircle size={20} aria-hidden="true" />
          Ask the assistant
        </button>
      )}

      <ChatWidget
        open={chat.chatOpen}
        onClose={() => chat.setChatOpen(false)}
        messages={chat.messages}
        typing={chat.typing}
        message={chat.message}
        setMessage={chat.setMessage}
        language={chat.language}
        setLanguage={chat.setLanguage}
        onSend={chat.askAssistant}
      />

      <CartDrawer
        open={cartState.cartOpen}
        onClose={() => cartState.setCartOpen(false)}
        cart={cartState.cart}
        cartCount={cartState.cartCount}
        cartTotal={cartState.cartTotal}
        onUpdateQuantity={cartState.updateQuantity}
        onCheckout={handleCheckout}
        checkingOut={checkingOut}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default App;
