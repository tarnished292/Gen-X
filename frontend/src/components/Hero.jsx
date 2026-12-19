const WORDS = ["Not", "sure", "what", "to", "buy?"];

export default function Hero({ onOpenChat }) {
  return (
    <section className="relative overflow-hidden">
      {/* parallax orbs */}
      <div aria-hidden="true" className="fx pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand/30 blur-3xl" style={{ transform: "translate3d(0, calc(var(--sy, 0) * 0.25px), 0)" }} />
      <div aria-hidden="true" className="fx pointer-events-none absolute -right-24 top-40 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl" style={{ transform: "translate3d(0, calc(var(--sy, 0) * -0.18px), 0)" }} />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-16 md:grid-cols-[1.15fr_0.85fr] md:pb-32 md:pt-24">
        <div className="fx" style={{ opacity: "calc(1 - var(--sy, 0) / 900)", transform: "translate3d(0, calc(var(--sy, 0) * 0.12px), 0)" }}>
          <p className="reveal inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-1.5 text-sm backdrop-blur" data-in="true">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> AI shopping assistant, live now
          </p>
          <h1 className="mt-6 text-6xl font-bold leading-[0.95] sm:text-7xl lg:text-8xl">
            {WORDS.map((w, i) => (
              <span key={w} className="word mr-[0.25em]"><span style={{ "--d": `${i * 90}ms` }}>{w}</span></span>
            ))}
            <br />
            <span className="word"><span style={{ "--d": "520ms" }} className="bg-gradient-to-r from-brand via-fuchsia-500 to-amber-400 bg-clip-text pb-2 text-transparent">Just ask.</span></span>
          </h1>
          <p className="reveal mt-8 max-w-md text-lg leading-relaxed text-muted" data-in="true" style={{ "--d": "700ms" }}>
            Describe what you need and the assistant picks from the real catalog, in English or your own language.
          </p>
          <div className="reveal mt-10 flex flex-wrap gap-3" data-in="true" style={{ "--d": "850ms" }}>
            <button onClick={onOpenChat} className="rounded-full bg-brand px-7 py-3.5 font-medium text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-brand-deep">
              Ask the assistant
            </button>
            <a href="#shop" className="rounded-full border border-ink/80 px-7 py-3.5 font-medium transition hover:bg-ink hover:text-paper">
              Browse products
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="fx reveal rounded-[2rem] border border-white/10 bg-night p-5 text-white shadow-2xl shadow-brand/20"
          data-in="true"
          style={{ "--d": "500ms", transform: "perspective(1400px) rotateY(calc(-9deg + min(var(--sy, 0), 700) * 0.012deg)) rotateX(4deg) translate3d(0, calc(var(--sy, 0) * -0.06px), 0)" }}
        >
          <div className="mb-4 flex items-center gap-2 text-xs text-white/60"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Assistant online</div>
          <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-brand px-4 py-3 text-sm">I need a gift under Rs 4,000 for my sister.</div>
          <div className="mt-3 w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-white/10 px-4 py-3 text-sm leading-relaxed">Three options fit that budget. Want something practical, or something she wouldn't buy herself?</div>
          <div className="ml-auto mt-3 w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-brand px-4 py-3 text-sm">Something she wouldn't buy herself.</div>
          <div className="mt-3 flex w-fit gap-1.5 rounded-2xl rounded-bl-sm bg-white/10 px-4 py-4">
            {[0, 150, 300].map((d) => <span key={d} className="h-2 w-2 animate-pulse rounded-full bg-white/70" style={{ animationDelay: `${d}ms` }} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
