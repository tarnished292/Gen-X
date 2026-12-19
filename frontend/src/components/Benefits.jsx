import { Truck, RotateCcw, Languages } from "lucide-react";
import Reveal from "./Reveal";

const items = [
  {
    icon: Truck,
    stat: "Rs 5,000",
    statLabel: "free delivery threshold",
    title: "Free delivery on orders over Rs 5,000",
    text: "Your order is packed carefully and shipped to your door. Smaller orders ship for a flat fee that's shown at checkout, before you pay.",
    panel: "bg-brand-soft text-brand",
    chip: "bg-brand text-white",
  },
  {
    icon: RotateCcw,
    stat: "30 days",
    statLabel: "to change your mind",
    title: "30-day returns, no questions",
    text: "Changed your mind or it isn't quite right? Send it back unused within 30 days and we'll sort out the refund.",
    panel: "bg-brand text-white",
    chip: "bg-white text-brand-deep",
  },
  {
    icon: Languages,
    stat: "3 languages",
    statLabel: "English, नेपाली, हिन्दी",
    title: "Help in the language you think in",
    text: "Ask the assistant about products, budgets and delivery in English, Nepali or Hindi, and get a clear answer back in the same language.",
    panel: "bg-brand-soft text-brand",
    chip: "bg-brand text-white",
  },
];

export default function Benefits() {
  return (
    <section id="why" aria-label="Why shop with us" className="mx-auto max-w-6xl space-y-20 px-5 py-20 md:space-y-32 md:py-28">
      {items.map(({ icon: Icon, stat, statLabel, title, text, panel, chip }, i) => {
        const textRight = i % 2 === 1; // rows go left, right, left
        return (
          <div key={title} className="grid items-center gap-10 md:grid-cols-2 md:gap-20">
            <Reveal from={textRight ? "right" : "left"} className={textRight ? "md:order-2" : ""}>
              <p className="font-display text-sm font-bold tracking-[0.2em] text-brand">0{i + 1}</p>
              <h3 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">{title}</h3>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{text}</p>
            </Reveal>

            <Reveal from={textRight ? "left" : "right"} delay={120} className={textRight ? "md:order-1" : ""}>
              {/* thin strip with the icon block joined to its end */}
              <div className={`flex h-28 overflow-hidden rounded-2xl sm:h-32 ${panel}`}>
                <span className={`grid w-24 shrink-0 place-items-center sm:w-32 ${chip}`}>
                  <Icon size={32} aria-hidden="true" />
                </span>
                <div className="flex flex-1 flex-col justify-center px-6 sm:px-8">
                  <p className="font-display text-3xl font-bold tracking-tight sm:text-5xl">{stat}</p>
                  <p className="mt-1 text-sm opacity-80">{statLabel}</p>
                </div>
              </div>
            </Reveal>
          </div>
        );
      })}
    </section>
  );
}