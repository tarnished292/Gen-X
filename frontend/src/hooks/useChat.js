import { useState } from "react";
import { api } from "../services/api";
import { getLocalAnswer } from "../utils/localAssistant";

const WELCOME = {
  role: "assistant",
  text: "Namaste! Welcome to Sajilo Store. I'm your AI shopping assistant. How can I help you today?",
};

export function useChat(products) {
  const [chatOpen, setChatOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [language, setLanguage] = useState("en");
  const [messages, setMessages] = useState([WELCOME]);
  const [typing, setTyping] = useState(false);

  async function askAssistant(question) {
    const userText = (question || message).trim();
    if (!userText) return;

    setMessages((prev) => [...prev, { role: "user", text: userText }]);
    setMessage("");
    setTyping(true);

    let answer;

    try {
      if (api.enabled) {
        const data = await api.sendChatMessage(userText, language);
        answer = data.reply;
      }
    } catch {
      // backend unavailable: fall through to local answer
    }

    if (!answer) {
      answer = getLocalAnswer(userText, products);
      await new Promise((resolve) => setTimeout(resolve, 500));
    }

    setMessages((prev) => [...prev, { role: "assistant", text: answer }]);
    setTyping(false);
  }

  return {
    chatOpen,
    setChatOpen,
    message,
    setMessage,
    language,
    setLanguage,
    messages,
    typing,
    askAssistant,
  };
}
