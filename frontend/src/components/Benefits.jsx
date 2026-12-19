import { Truck, RotateCcw, Languages } from "lucide-react";

const items = [
  { icon: Truck, title: "Free delivery over Rs 5,000", text: "Smaller orders ship for a flat fee shown at checkout." },
  { icon: RotateCcw, title: "30-day returns", text: "Change your mind and send it back, unused." },
  { icon: Languages, title: "Help in your language", text: "Ask the assistant in the language you think in." },
];

export default function Benefits() {
  return (
    <section id="why" aria-label="Why shop with us" className="border-y border-line bg-surface">
      <ul className="mx-auto grid max-w-6xl divide-y divide-line px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex gap-4 py-7 sm:px-8 sm:first:pl-0 sm:last:pr-0">
            <Icon size={24} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
            <div>
              <h3 className="text-base font-bold">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
