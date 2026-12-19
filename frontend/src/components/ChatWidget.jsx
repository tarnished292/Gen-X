
import { useEffect, useRef } from "react";
import { X, SendHorizontal } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { pick } from "../lib/money";

const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "ne", label: "नेपाली" },
  { value: "hi", label: "हिन्दी" },
];

export default function ChatWidget({
  open,
  onClose,
  messages = [],
  typing,
  message,
  setMessage,
  language,
  setLanguage,
  onSend,
}) {
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    if (message?.trim() && !typing) onSend();
  };

  return (
    <section
      role="dialog"
      aria-label="Shopping assistant"
      className="fixed inset-0 z-50 flex flex-col bg-surface sm:inset-auto sm:bottom-5 sm:right-5 sm:h-[600px] sm:w-[400px] sm:rounded-3xl sm:shadow-2xl sm:ring-1 sm:ring-line"
    >
      <header className="flex items-center justify-between border-b border-line px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 shrink-0">
            <img
              src="/aicon.jfif"
              alt="Shopping assistant"
              className="h-full w-full rounded-full object-cover ring-1 ring-line"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-surface bg-emerald-500"
            />
          </div>

          <div>
            <h2 className="text-lg font-bold leading-tight">
              Shopping assistant
            </h2>
            <p className="text-xs text-muted">
              AI answers can be wrong. Check details before you buy.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {language !== undefined && setLanguage && (
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label="Reply language"
              className="rounded-lg border border-line bg-surface px-2 py-1.5 text-sm"
            >
              {LANGUAGES.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.label}
                </option>
              ))}
            </select>
          )}

          <button
            onClick={onClose}
            aria-label="Close assistant"
            className="grid h-9 w-9 place-items-center rounded-full hover:bg-paper"
          >
            <X size={20} />
          </button>
        </div>
      </header>

      <div
        className="flex-1 space-y-3 overflow-y-auto px-5 py-4"
        aria-live="polite"
      >
        {messages.length === 0 && (
          <div className="flex items-start gap-2.5 rounded-2xl bg-paper p-4">
            <img
              src="/aicon.jfif"
              alt="AI assistant"
              className="h-8 w-8 shrink-0 rounded-full object-cover"
            />
            <p className="text-sm leading-relaxed text-muted">
              Tell me what you're shopping for, your budget, or who it's for.
              I'll suggest products from the catalog.
            </p>
          </div>
        )}

        {messages.map((m, i) => {
          const role = pick(m, "role", "sender", "from");
          const mine = role === "user";
          const content = pick(m, "text", "content", "message") ?? "";

          return (
            <div
              key={m.id ?? i}
              className={`flex items-end gap-2 ${
                mine ? "justify-end" : "justify-start"
              }`}
            >
              {!mine && (
                <img
                  src="/aicon.jfif"
                  alt="AI assistant"
                  className="h-7 w-7 shrink-0 rounded-full object-cover ring-1 ring-line"
                />
              )}

              <div
                className={`max-w-[85%] min-w-0 overflow-hidden rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  mine
                    ? "rounded-br-sm bg-brand text-white"
                    : "rounded-bl-sm bg-paper text-ink"
                }`}
              >
                {mine ? (
                  <p className="whitespace-pre-wrap break-words">
                    {content}
                  </p>
                ) : (
                  <div className="chat-markdown break-words">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        a: ({ children, ...props }) => (
                          <a
                            {...props}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {children}
                          </a>
                        ),
                      }}
                    >
                      {String(content)}
                    </ReactMarkdown>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {typing && (
          <div className="flex items-end gap-2" role="status">
            <img
              src="/aicon.jfif"
              alt="AI assistant"
              className="h-7 w-7 shrink-0 rounded-full object-cover ring-1 ring-line"
            />

            <div className="flex w-fit gap-1.5 rounded-2xl rounded-bl-sm bg-paper px-4 py-3.5">
              <span className="sr-only">Assistant is typing</span>
              {[0, 150, 300].map((d) => (
                <span
                  key={d}
                  className="h-2 w-2 animate-pulse rounded-full bg-muted"
                  style={{ animationDelay: `${d}ms` }}
                />
              ))}
            </div>
          </div>
        )}

        <div ref={endRef} />
      </div>

      <form
        onSubmit={submit}
        className="flex gap-2 border-t border-line p-3"
      >
        <label htmlFor="chat-input" className="sr-only">
          Your message
        </label>

        <input
          id="chat-input"
          ref={inputRef}
          value={message ?? ""}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask about a product"
          className="min-w-0 flex-1 rounded-full border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-brand"
        />

        <button
          type="submit"
          disabled={!message?.trim() || typing}
          aria-label="Send message"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-white hover:bg-brand-deep disabled:opacity-40"
        >
          <SendHorizontal size={18} />
        </button>
      </form>
    </section>
  );
}
