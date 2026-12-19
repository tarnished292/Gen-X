import { useEffect } from "react";

const clamp = (n) => Math.min(1, Math.max(0, n));

/** Writes page-level scroll values to <html>: --sy (px scrolled) and --prog (0 to 1). Runs once in App. */
export function useScrollVars() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--sy", window.scrollY.toFixed(1));
      root.style.setProperty("--prog", max > 0 ? (window.scrollY / max).toFixed(4) : "0");
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
}

/**
 * Sets --p (0 to 1) on an element as it scrolls.
 * mode "pass": 0 when it enters at the bottom, 1 when it leaves at the top.
 * mode "pin":  0 to 1 while a tall element is scrolled through (for sticky sections).
 * onProgress receives the raw value too, so a component can switch state at thresholds.
 */
export function useElementProgress(ref, mode = "pass", onProgress) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const calc = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp(mode === "pin" ? -r.top / Math.max(1, r.height - vh) : (vh - r.top) / (vh + r.height));
      el.style.setProperty("--p", p.toFixed(4));
      onProgress?.(p);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, mode]);
}
