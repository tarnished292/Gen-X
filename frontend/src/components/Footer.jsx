export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-lg font-bold text-ink">Store</p>
        <nav aria-label="Footer" className="flex gap-6">
          <a href="#shop" className="hover:text-ink">Shop</a>
          <a href="#why" className="hover:text-ink">Delivery and returns</a>
          <a href="#assistant" className="hover:text-ink">Assistant</a>
        </nav>
        <p>&copy; {new Date().getFullYear()} Store. All rights reserved.</p>
      </div>
    </footer>
  );
}
