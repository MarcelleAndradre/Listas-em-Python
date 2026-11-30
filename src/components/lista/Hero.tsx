import { useEffect, useState } from "react";
import { CodeBlock } from "./CodeBlock";

const FLOATING_LINES = [
  "lista = []",
  'lista.append("🐍")',
  "lista.append(42)",
  "lista.extend([1, 2, 3])",
  "lista.insert(0, True)",
  "print(lista)",
  "# [True, '🐍', 42, 1, 2, 3]",
  "lista.sort()",
  "lista.reverse()",
  "lista.pop()",
];

const BUILD_STEPS = [
  "minha_lista = []",
  'minha_lista.append(1)',
  'minha_lista.append("Python")',
  'minha_lista.append(3.14)',
  'minha_lista.append(True)',
  '# minha_lista = [1, "Python", 3.14, True]',
];

export function Hero() {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const id = setInterval(() => {
      setStep((s) => (s >= BUILD_STEPS.length ? 1 : s + 1));
    }, 1400);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="relative min-h-[100vh] flex items-center justify-center overflow-hidden px-4">
      {/* floating code background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {FLOATING_LINES.map((line, i) => (
          <div
            key={i}
            className="absolute font-mono text-xs sm:text-sm text-neon-green/40 whitespace-nowrap animate-float-up"
            style={{
              left: `${(i * 11) % 90 + 5}%`,
              bottom: `-${(i * 7) % 50}px`,
              animationDelay: `${i * 1.2}s`,
              animationDuration: `${10 + (i % 5) * 2}s`,
            }}
          >
            {line}
          </div>
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background pointer-events-none" />

      <div className="relative z-10 max-w-5xl w-full mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 font-mono text-xs">
          <span className="size-2 rounded-full bg-neon-green animate-pulse-slow" />
          <span className="text-muted-foreground">python &gt; lists.run()</span>
        </div>

        <h1 className="font-mono font-black text-5xl sm:text-7xl lg:text-8xl tracking-tighter leading-none">
          <span className="neon-text-cyan animate-blink">[</span>
          <span className="neon-text-green"> Lista.py </span>
          <span className="neon-text-cyan animate-blink">]</span>
        </h1>

        <p className="mt-8 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
          Tudo que você precisa saber sobre <span className="neon-text-green font-semibold">Listas em Python</span>.
        </p>

        <div className="mt-12 max-w-xl mx-auto text-left">
          <CodeBlock
            code={BUILD_STEPS.slice(0, step).join("\n")}
            showCopy={false}
          />
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <a
            href="#what-is"
            className="px-6 py-3 rounded-lg font-mono text-sm font-semibold bg-neon-green text-[oklch(0.14_0.02_240)] hover:shadow-[0_0_30px_oklch(0.88_0.24_145/0.6)] transition-shadow"
          >
            $ começar →
          </a>
          <a
            href="#cheatsheet"
            className="px-6 py-3 rounded-lg font-mono text-sm glass-cyan text-neon-cyan hover:scale-105 transition-transform"
          >
            ver cheatsheet
          </a>
        </div>

        <div className="mt-20 animate-pulse-slow text-neon-cyan font-mono text-xs">
          ▼ scroll
        </div>
      </div>
    </header>
  );
}