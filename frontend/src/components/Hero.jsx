export default function Hero({ onOpenChat }) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
      <div>
        <h1 className="text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
          Not sure what to buy? Just ask.
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
          Describe what you need and our assistant picks from the real catalog, in English or your own language.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={onOpenChat} className="rounded-full bg-brand px-6 py-3 font-medium text-white hover:bg-brand-deep">
            Ask the assistant
          </button>
          <a href="#shop" className="rounded-full border border-ink px-6 py-3 font-medium hover:bg-ink hover:text-paper">
            Browse products
          </a>
        </div>
      </div>

      {/* Illustrative conversation: the one memorable element on the page */}
      <div className="rounded-3xl bg-night p-5 text-white shadow-xl" aria-hidden="true">
        <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-brand px-4 py-3 text-sm">
          I need a gift under $40 for my sister.
        </div>
        <div className="mt-3 w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-white/10 px-4 py-3 text-sm leading-relaxed">
          Three options fit that budget. Want something practical, or something she wouldn't buy herself?
        </div>
        <div className="ml-auto mt-3 w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-brand px-4 py-3 text-sm">
          Something she wouldn't buy herself.
        </div>
        <div className="mt-3 flex w-fit gap-1.5 rounded-2xl rounded-bl-sm bg-white/10 px-4 py-4">
          <span className="h-2 w-2 animate-pulse rounded-full bg-white/70" />
          <span className="h-2 w-2 animate-pulse rounded-full bg-white/70 [animation-delay:150ms]" />
          <span className="h-2 w-2 animate-pulse rounded-full bg-white/70 [animation-delay:300ms]" />
        </div>
      </div>
    </section>
  );
}
