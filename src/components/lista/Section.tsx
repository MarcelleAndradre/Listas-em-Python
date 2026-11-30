import { useEffect, useRef, useState } from "react";

interface Props {
  id: string;
  num: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function Section({ id, num, title, subtitle, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={`relative py-20 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-xs px-2 py-1 rounded glass-cyan text-neon-cyan">
            // {num}
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-[oklch(0.85_0.22_150/0.4)] to-transparent" />
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
          <span className="neon-text-green">{title}</span>
        </h2>
        {subtitle && (
          <p className="mt-3 text-muted-foreground max-w-2xl">{subtitle}</p>
        )}
      </div>
      {children}
    </section>
  );
}