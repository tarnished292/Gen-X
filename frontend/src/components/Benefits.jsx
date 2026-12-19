import { Truck, RotateCcw, Languages } from "lucide-react";
import Reveal from "./Reveal";

const items = [
  { icon: Truck, title: "Free delivery over Rs 5,000", text: "Smaller orders ship for a flat fee shown at checkout." },
  { icon: RotateCcw, title: "30-day returns", text: "Change your mind and send it back, unused." },
  { icon: Languages, title: "Help in your language", text: "Ask the assistant in the language you think in." },
];

export default function Benefits() {
  return (
    <section id="why" aria-label="Why shop with us" className="mx-auto max-w-6xl px-5 py-20">
      <ul className="grid gap-4 sm:grid-cols-3">
        {items.map(({ icon: Icon, title, text }, i) => (
          <Reveal as="li" key={title} delay={i * 120} className="rounded-3xl border border-line bg-surface p-7 transition hover:-translate-y-1 hover:shadow-xl">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-brand"><Icon size={22} aria-hidden="true" /></span>
            <h3 className="mt-5 text-lg font-bold">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
