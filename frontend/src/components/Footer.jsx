export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <nav aria-label="Footer" className="flex gap-6">
          <a href="#shop" className="hover:text-ink">Shop</a>
          <a href="#how" className="hover:text-ink">How it works</a>
          <a href="#assistant" className="hover:text-ink">Assistant</a>
        </nav>
        <p>&copy; {new Date().getFullYear()} Gen-X. All rights reserved.</p>
      </div>
      <p
        aria-hidden="true"
        className="fx select-none whitespace-nowrap text-center font-display text-[26vw] font-bold leading-[0.8] tracking-tighter text-ink/[0.06]"
        style={{ transform: "translate3d(0, calc(var(--prog, 0) * 40px - 30px), 0)" }}
      >
        Gen-X
      </p>
    </footer>
  );
}
