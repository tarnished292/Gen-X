export default function AIBanner({ onOpenChat }) {
  return (
    <section id="assistant" className="scroll-mt-20 px-5 pb-16 md:pb-24">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 rounded-3xl bg-brand px-8 py-12 text-white md:flex-row md:items-center md:px-14">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold sm:text-4xl">Tell us what you need. We'll find it.</h2>
          <p className="mt-3 text-white/80">
            Compare options, check what's in stock, and get answers about delivery without leaving the page.
          </p>
        </div>
        <button onClick={onOpenChat} className="shrink-0 rounded-full bg-white px-7 py-3.5 font-medium text-brand-deep hover:bg-brand-soft">
          Start a chat
        </button>
      </div>
    </section>
  );
}
