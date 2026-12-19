const WORDS = ["Electronics", "Beauty", "Fashion", "Home", "Ask the AI", "Free delivery"];

function Row({ outline, reverse }) {
  const items = Array.from({ length: 8 }, () => WORDS).flat();
  return (
    <div
      className="fx flex w-max items-center gap-8 whitespace-nowrap font-display text-6xl font-bold uppercase tracking-tight sm:text-8xl"
      style={{
        transform: reverse
          ? "translate3d(min(0px, calc(-4200px + var(--sy, 0) * 0.45px)), 0, 0)"
          : "translate3d(calc(var(--sy, 0) * -0.45px), 0, 0)",
        ...(outline ? { WebkitTextStroke: "1.5px var(--ink)", color: "transparent" } : {}),
      }}
    >
      {items.map((w, i) => (
        <span key={i} className="flex items-center gap-8">
          {w}
          <span className="text-brand" style={{ WebkitTextStroke: 0 }}>✦</span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-hidden="true" className="select-none space-y-2 overflow-hidden border-y border-line py-8">
      <Row />
      <Row outline reverse />
    </section>
  );
}
