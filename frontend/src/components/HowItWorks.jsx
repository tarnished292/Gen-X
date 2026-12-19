import { useRef, useState } from "react";
import { useElementProgress } from "../hooks/useScroll";

const STEPS = [
  { title: "Tell us what you need", text: "Type it the way you'd say it. A budget, a person, an occasion. English, नेपाली or हिन्दी." },
  { title: "We search the real catalog", text: "The assistant only suggests products that exist, with today's price and what's actually in stock." },
  { title: "Add to cart in one tap", text: "Pick what you like, check out, and you're done. No filters, no scrolling through pages." },
];

const BUBBLES = [
  { me: true, text: "A gift under Rs 4,000 for my sister, she loves coffee." },
  { me: false, text: "Found two in stock: the Ceramic Coffee Mug at Rs 799 and the Everyday Watch at Rs 5,499 is over budget. Want more mug ideas?" },
  { me: true, text: "The mug. Add it please." },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const [step, setStep] = useState(0);
  useElementProgress(ref, "pin", (p) => setStep(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length))));

  return (
    <section id="how" ref={ref} className="relative scroll-mt-20" style={{ height: "300vh" }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand">How it works</p>
            <div className="relative mt-6 h-64">
              {STEPS.map((s, i) => (
                <div
                  key={s.title}
                  className="absolute inset-0 transition-all duration-700 ease-out"
                  style={{ opacity: step === i ? 1 : 0, transform: `translateY(${step === i ? 0 : step > i ? -40 : 40}px)`, pointerEvents: step === i ? "auto" : "none" }}
                  aria-hidden={step !== i}
                >
                  <span className="font-display text-8xl font-bold text-brand/25">0{i + 1}</span>
                  <h2 className="-mt-4 text-4xl font-bold leading-tight sm:text-5xl">{s.title}</h2>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{s.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex gap-2" aria-hidden="true">
              {STEPS.map((_, i) => (
                <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === step ? "w-12 bg-brand" : "w-4 bg-line"}`} />
              ))}
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm rounded-[2rem] border border-line bg-surface p-4 shadow-2xl" aria-hidden="true">
            <div className="mb-3 flex items-center gap-2 border-b border-line pb-3">
              <span className="h-2.5 w-2.5 rounded-full bg-brand" />
              <span className="text-sm font-medium">Shopping assistant</span>
            </div>
            <div className="min-h-[300px] space-y-3">
              {BUBBLES.map((b, i) => (
                <p
                  key={i}
                  className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed transition-all duration-700 ${b.me ? "ml-auto rounded-br-sm bg-brand text-white" : "rounded-bl-sm bg-paper"}`}
                  style={{ opacity: i <= step ? 1 : 0, transform: i <= step ? "none" : "translateY(16px) scale(.96)" }}
                >
                  {b.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
