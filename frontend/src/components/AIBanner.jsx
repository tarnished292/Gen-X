import { useRef } from "react";
import { useElementProgress } from "../hooks/useScroll";

export default function AIBanner({ onOpenChat }) {
  const ref = useRef(null);
  useElementProgress(ref, "pass");
  return (
    <section id="assistant" ref={ref} className="scroll-mt-20 px-3 pb-20 md:pb-28">
      <div
        className="fx relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 overflow-hidden bg-brand px-8 py-16 text-white md:flex-row md:items-center md:px-16 md:py-20"
        style={{ transform: "scale(min(1, calc(0.86 + var(--p, 0) * 0.5)))", borderRadius: "calc(56px - min(var(--p, 0) * 40px, 28px))" }}
      >
        <div className="max-w-xl">
          <h2 className="text-4xl font-bold leading-tight sm:text-5xl">Tell us what you need. We'll find it.</h2>
          <p className="mt-4 text-lg text-white/80">
            Compare laptops, check what's in stock, and get answers about delivery without leaving the page.
          </p>
        </div>
        <button onClick={onOpenChat} className="relative shrink-0 rounded-full bg-white px-8 py-4 font-medium text-brand-deep transition hover:-translate-y-0.5 hover:bg-white/90">
          Start a chat
        </button>
      </div>
    </section>
  );
}