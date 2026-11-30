import { useEffect, useState } from "react";
import { CodeBlock } from "./CodeBlock";
import { RefreshCw } from "lucide-react";

const NEW_ITEMS = [4, 5, 6];

export function AppendVsExtend() {
  const [step, setStep] = useState(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (step >= 4) return;
    const id = setTimeout(() => setStep((s) => s + 1), 900);
    return () => clearTimeout(id);
  }, [step, tick]);

  const replay = () => { setStep(0); setTick((t) => t + 1); };

  // append: appended single nested list
  const appendList: Array<number | number[]> = [1, 2, 3];
  if (step >= 4) appendList.push(NEW_ITEMS);

  // extend: items added one by one
  const extendList = [1, 2, 3, ...NEW_ITEMS.slice(0, Math.max(0, step - 1))];

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          onClick={replay}
          className="flex items-center gap-2 px-4 py-2 rounded-lg glass-cyan text-neon-cyan font-mono text-sm hover:scale-105 transition-transform"
        >
          <RefreshCw className="size-4" /> reiniciar animação
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* APPEND */}
        <div className="glass rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-2xl font-bold neon-text-green">.append()</span>
            <span className="text-xs text-muted-foreground">→ adiciona como UM elemento</span>
          </div>
          <CodeBlock code={"a = [1, 2, 3]\na.append([4, 5, 6])"} showCopy={false} />
          <div className="flex flex-wrap items-center gap-2 min-h-24 p-4 rounded-xl bg-[oklch(0.14_0.02_240/0.5)] border border-[oklch(0.85_0.22_150/0.18)]">
            {appendList.map((v, i) => (
              <div
                key={i}
                className={`px-3 py-2 rounded-lg font-mono text-sm transition-all duration-500 ${
                  Array.isArray(v)
                    ? "neon-border-green text-neon-green animate-fade-in-up bg-[oklch(0.88_0.24_145/0.1)]"
                    : "glass text-foreground/80"
                }`}
              >
                {Array.isArray(v) ? `[${v.join(", ")}]` : v}
              </div>
            ))}
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            resultado: <span className="neon-text-green">[1, 2, 3, [4, 5, 6]]</span> — len = 4
          </p>
        </div>

        {/* EXTEND */}
        <div className="glass-cyan rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-2xl font-bold neon-text-cyan">.extend()</span>
            <span className="text-xs text-muted-foreground">→ adiciona um por um</span>
          </div>
          <CodeBlock code={"a = [1, 2, 3]\na.extend([4, 5, 6])"} showCopy={false} />
          <div className="flex flex-wrap items-center gap-2 min-h-24 p-4 rounded-xl bg-[oklch(0.14_0.02_240/0.5)] border border-[oklch(0.85_0.16_200/0.2)]">
            {extendList.map((v, i) => (
              <div
                key={i}
                className={`px-3 py-2 rounded-lg font-mono text-sm transition-all duration-500 ${
                  i >= 3
                    ? "neon-border-cyan text-neon-cyan animate-fade-in-up bg-[oklch(0.85_0.16_200/0.1)]"
                    : "glass text-foreground/80"
                }`}
              >
                {v}
              </div>
            ))}
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            resultado: <span className="neon-text-cyan">[1, 2, 3, 4, 5, 6]</span> — len = 6
          </p>
        </div>
      </div>
    </div>
  );
}