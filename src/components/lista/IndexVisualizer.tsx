import { useState } from "react";
import { InlineCode } from "./CodeBlock";

const ITEMS = [
  { v: '"py"', display: '"py"' },
  { v: "42", display: "42" },
  { v: "True", display: "True" },
  { v: "3.14", display: "3.14" },
  { v: '"🐍"', display: '"🐍"' },
];

export function IndexVisualizer() {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <p className="font-mono text-sm text-muted-foreground mb-2">
          lista = [{ITEMS.map((i) => i.v).join(", ")}]
        </p>
      </div>

      <div className="relative">
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {ITEMS.map((item, i) => {
            const active = hover === i;
            return (
              <button
                key={i}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className="group flex flex-col items-center gap-2 outline-none"
              >
                <span className={`font-mono text-xs transition-colors ${active ? "neon-text-green" : "text-muted-foreground/60"}`}>
                  {i}
                </span>
                <div
                  className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl flex items-center justify-center font-mono text-base sm:text-lg font-semibold transition-all duration-300 ${
                    active
                      ? "neon-border-green scale-110 text-neon-green bg-[oklch(0.88_0.24_145/0.1)]"
                      : "glass text-foreground/90"
                  }`}
                >
                  {item.display}
                </div>
                <span className={`font-mono text-xs transition-colors ${active ? "neon-text-cyan" : "text-muted-foreground/40"}`}>
                  {i - ITEMS.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
        <div className="glass rounded-xl p-5 text-center">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">índice positivo</p>
          <p className="font-mono text-lg">
            <InlineCode>lista[{hover ?? 0}]</InlineCode>{" "}
            <span className="text-muted-foreground">→</span>{" "}
            <span className="neon-text-green">{ITEMS[hover ?? 0].v}</span>
          </p>
        </div>
        <div className="glass-cyan rounded-xl p-5 text-center">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">índice negativo</p>
          <p className="font-mono text-lg">
            <InlineCode>lista[{(hover ?? 0) - ITEMS.length}]</InlineCode>{" "}
            <span className="text-muted-foreground">→</span>{" "}
            <span className="neon-text-cyan">{ITEMS[hover ?? 0].v}</span>
          </p>
        </div>
      </div>

      <p className="text-center text-sm text-muted-foreground font-mono">
        // passe o mouse nos blocos para acessar
      </p>
    </div>
  );
}