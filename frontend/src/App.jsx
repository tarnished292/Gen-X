import { useState } from "react";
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

import { useProducts } from "./hooks/useProducts";
import { useCart } from "./hooks/useCart";
import { useChat } from "./hooks/useChat";
import { api } from "./services/api";

function App() {
  const { products, loading } = useProducts();
  const cartState = useCart();
  const chat = useChat(products);
  const [checkingOut, setCheckingOut] = useState(false);

  async function handleCheckout() {
    if (!api.enabled) {
      alert("Demo only: set VITE_API_URL to connect your checkout API.");
      return;
    }

    setCheckingOut(true);
    try {
      const items = cartState.cart.map((i) => ({ id: i.id, quantity: i.quantity }));
      const order = await api.createOrder(items);
      alert(`Order placed! ${order.orderId ? "Order ID: " + order.orderId : ""}`);
      cartState.clearCart();
      cartState.setCartOpen(false);
    } catch {
      alert("Could not place the order. Please try again.");
    } finally {
      setCheckingOut(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#24231f]">
      <AnnouncementBar />

      <Navbar
        cartCount={cartState.cartCount}
        onOpenCart={() => cartState.setCartOpen(true)}
        onOpenChat={() => chat.setChatOpen(true)}
      />

      <Hero onOpenChat={() => chat.setChatOpen(true)} />
      <Benefits />
      <ProductGrid
        products={products}
        loading={loading}
        onAdd={cartState.addToCart}
      />
      <AIBanner onOpenChat={() => chat.setChatOpen(true)} />
      <Footer />

      {!chat.chatOpen && (
        <button
          onClick={() => chat.setChatOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-[#8975db] text-white p-4 rounded-full shadow-xl hover:scale-105 transition"
          aria-label="Open AI assistant"
        >
          <MessageCircle size={25} />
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
    </div>
  );
}

export default App;
