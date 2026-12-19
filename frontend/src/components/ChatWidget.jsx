import { Bot, Send, User, X } from "lucide-react";
import { chatSuggestions } from "../data/constants";

export default function ChatWidget({
  open,
  onClose,
  messages,
  typing,
  message,
  setMessage,
  language,
  setLanguage,
  onSend,
}) {
  if (!open) return null;

  return (
    <div className="fixed bottom-5 right-4 left-4 sm:left-auto sm:right-6 z-50 sm:w-[390px] h-[570px] max-h-[80vh] bg-white rounded-3xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
      <div className="bg-[#282720] text-white px-5 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-[#8975db] p-2.5 rounded-xl">
            <Bot size={22} />
          </div>
          <div>
            <p className="font-bold text-sm">Sajilo AI</p>
            <p className="text-xs text-emerald-400 mt-1">● Online · Shopping assistant</p>
          </div>
        </div>

        <button onClick={onClose} aria-label="Close chat">
          <X size={21} />
        </button>
      </div>

      <div className="px-4 py-3 border-b flex items-center justify-between">
        <span className="text-xs text-gray-500">Conversation language</span>
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setLanguage("en")}
            className={`text-xs px-3 py-1.5 rounded-md ${
              language === "en" ? "bg-white shadow font-semibold" : ""
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage("ne")}
            className={`text-xs px-3 py-1.5 rounded-md ${
              language === "ne" ? "bg-white shadow font-semibold" : ""
            }`}
          >
            नेपाली
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#faf9f6]">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "assistant" && (
              <div className="bg-[#8975db] text-white p-2 rounded-full h-fit">
                <Bot size={15} />
              </div>
            )}

            <div
              className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm whitespace-pre-line leading-relaxed ${
                msg.role === "user"
                  ? "bg-[#8975db] text-white rounded-tr-sm"
                  : "bg-white border border-gray-100 text-gray-700 rounded-tl-sm"
              }`}
            >
              {msg.text}
            </div>

            {msg.role === "user" && (
              <div className="bg-gray-200 p-2 rounded-full h-fit">
                <User size={15} />
              </div>
            )}
          </div>
        ))}

        {typing && (
          <div className="flex gap-2 justify-start">
            <div className="bg-[#8975db] text-white p-2 rounded-full h-fit">
              <Bot size={15} />
            </div>
            <div className="bg-white border border-gray-100 text-gray-400 rounded-2xl rounded-tl-sm px-4 py-3 text-sm">
              Typing...
            </div>
          </div>
        )}

        {messages.length === 1 && (
          <div className="pt-2 space-y-2">
            <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider">
              Suggested questions
            </p>
            {chatSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => onSend(suggestion)}
                className="block w-full text-left bg-white border border-gray-200 rounded-xl px-3 py-3 text-xs text-gray-600 hover:border-[#8975db]"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSend();
        }}
        className="p-3 border-t bg-white flex gap-2"
      >
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={language === "ne" ? "आफ्नो प्रश्न लेख्नुहोस्..." : "Ask me anything..."}
          className="flex-1 min-w-0 bg-gray-100 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#8975db]/30"
        />

        <button
          type="submit"
          disabled={!message.trim() || typing}
          className="bg-[#8975db] text-white p-3 rounded-xl disabled:opacity-40"
          aria-label="Send message"
        >
          <Send size={18} />
        </button>
      </form>

      <div className="text-center text-[10px] text-gray-400 pb-2">
        Powered by Sajilo AI · Demo assistant
      </div>
    </div>
  );
}
