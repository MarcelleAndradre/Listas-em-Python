import { useEffect, useState } from "react";

export function ScrollProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setPct(total > 0 ? (h.scrollTop / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-50 bg-[oklch(0.14_0.02_240/0.6)]">
      <div
        className="h-full bg-gradient-to-r from-neon-green via-neon-cyan to-neon-green transition-[width] duration-150 shadow-[0_0_10px_oklch(0.88_0.24_145/0.6)]"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}