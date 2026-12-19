export default function ScrollProgress() {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[3px]" aria-hidden="true">
      <div className="fx h-full origin-left bg-brand" style={{ transform: "scaleX(var(--prog, 0))" }} />
    </div>
  );
}
