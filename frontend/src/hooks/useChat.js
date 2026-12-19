import { useState, useCallback } from "react";
import { api } from "../services/api";
import { money } from "../lib/money";

const uid = () => crypto.randomUUID();

// Offline demo assistant: keyword + budget matching over the local catalog.
function localReply(text, products) {
  const q = text.toLowerCase();
  const budget = q.match(/(?:under|below|less than|budget)\s*(?:rs\.?|npr)?\s*(\d[\d,]*)/);
  const max = budget ? Number(budget[1].replace(/,/g, "")) : Infinity;
  const words = q.split(/\W+/).filter((w) => w.length > 2);

  const scored = products
    .filter((p) => p.stock > 0 && p.price <= max)
    .map((p) => {
      const hay = `${p.name} ${p.category}`.toLowerCase();
      return { p, score: words.filter((w) => hay.includes(w)).length };
    })
    .sort((a, b) => b.score - a.score || b.p.rating - a.p.rating);

  const matches = scored.filter((s) => s.score > 0 || budget).slice(0, 3).map((s) => s.p);
  if (!matches.length) {
    return "I couldn't find a match for that. Try a product type like \"headphones\" or \"skincare\", or add a budget such as \"under 3000\".";
  }
  return (
    "Here are my top picks:\n" +
    matches.map((p) => `• ${p.name}: ${money(p.price)} (rated ${p.rating})`).join("\n") +
    "\n\n(Demo mode: connect the backend for full AI answers.)"
  );
}

export function useChat(products) {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [typing, setTyping] = useState(false);
  const [language, setLanguage] = useState("en");

  const askAssistant = useCallback(async () => {
    const text = message.trim();
    if (!text || typing) return;

    const history = messages.slice(-12).map((m) => ({ role: m.role, text: m.text }));
    setMessages((prev) => [...prev, { id: uid(), role: "user", text }]);
    setMessage("");
    setTyping(true);

    let reply;
    try {
      if (api.enabled) {
        const slim = products.map(({ id, name, category, price, stock, rating }) => ({ id, name, category, price, stock, rating }));
        const data = await api.chat({ message: text, language, history, products: slim });
        reply = data.reply;
      } else {
        await new Promise((r) => setTimeout(r, 600));
        reply = localReply(text, products);
      }
    } catch (err) {
      reply = err.message || "The assistant is unavailable right now. Please try again.";
    }

    setMessages((prev) => [...prev, { id: uid(), role: "assistant", text: reply }]);
    setTyping(false);
  }, [message, typing, messages, products, language]);

  return { chatOpen, setChatOpen, messages, message, setMessage, typing, language, setLanguage, askAssistant };
}
