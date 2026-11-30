import { useState } from "react";
import { InlineCode } from "./CodeBlock";

const MATRIX = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

export function MatrixView() {
  const [sel, setSel] = useState<{ r: number; c: number }>({ r: 1, c: 1 });

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-center">
      <div className="flex flex-col gap-2 w-fit mx-auto">
        <p className="font-mono text-xs text-muted-foreground mb-2">
          matriz = [[1,2,3], [4,5,6], [7,8,9]]
        </p>
        {MATRIX.map((row, r) => (
          <div key={r} className="flex gap-2">
            {row.map((val, c) => {
              const inRow = sel.r === r;
              const inCol = sel.c === c;
              const isSel = inRow && inCol;
              return (
                <button
                  key={c}
                  onClick={() => setSel({ r, c })}
                  className={`w-20 h-20 sm:w-24 sm:h-24 rounded-xl font-mono text-2xl font-bold transition-all duration-300 ${
                    isSel
                      ? "neon-border-green bg-[oklch(0.88_0.24_145/0.2)] text-neon-green scale-110"
                      : inRow || inCol
                      ? "neon-border-cyan bg-[oklch(0.85_0.16_200/0.08)] text-neon-cyan"
                      : "glass text-foreground/70 hover:scale-105"
                  }`}
                >
                  {val}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl p-6 space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-neon-cyan">acesso</p>
        <p className="font-mono text-2xl">
          <InlineCode>matriz[{sel.r}][{sel.c}]</InlineCode>{" "}
          <span className="text-muted-foreground">→</span>{" "}
          <span className="neon-text-green text-3xl">{MATRIX[sel.r][sel.c]}</span>
        </p>
        <div className="h-px bg-border" />
        <div className="space-y-2 text-sm text-muted-foreground font-mono">
          <p>linha completa: <span className="neon-text-cyan">matriz[{sel.r}]</span> = [{MATRIX[sel.r].join(", ")}]</p>
          <p>coluna completa: <span className="neon-text-cyan">[linha[{sel.c}] for linha in matriz]</span></p>
          <p className="text-foreground/80">→ [{MATRIX.map((row) => row[sel.c]).join(", ")}]</p>
        </div>
      </div>
    </div>
  );
}