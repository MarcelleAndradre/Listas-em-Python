import { useMemo, useState } from "react";

export function ComprehensionBuilder() {
  const [expr, setExpr] = useState("x**2");
  const [iter, setIter] = useState("range(10)");
  const [cond, setCond] = useState("x % 2 == 0");

  const formula = `[${expr} for x in ${iter}${cond ? ` if ${cond}` : ""}]`;

  const output = useMemo(() => {
    try {
      // Simulate a sandboxed eval for simple python-like expressions
      const rangeMatch = iter.match(/^range\((\d+)(?:,\s*(\d+))?(?:,\s*(\d+))?\)$/);
      let values: number[] = [];
      if (rangeMatch) {
        const a = Number(rangeMatch[1]);
        const b = rangeMatch[2] !== undefined ? Number(rangeMatch[2]) : undefined;
        const c = rangeMatch[3] !== undefined ? Number(rangeMatch[3]) : 1;
        if (b === undefined) for (let i = 0; i < a; i++) values.push(i);
        else for (let i = a; (c > 0 ? i < b : i > b); i += c) values.push(i);
      } else if (/^\[.*\]$/.test(iter.trim())) {
        values = JSON.parse(iter.replace(/'/g, '"'));
      } else {
        return "—";
      }

      const toJs = (s: string) =>
        s
          .replace(/\bx\b/g, "(x)")
          .replace(/\*\*/g, "**")
          .replace(/\band\b/g, "&&")
          .replace(/\bor\b/g, "||")
          .replace(/\bnot\b/g, "!")
          .replace(/\bTrue\b/g, "true")
          .replace(/\bFalse\b/g, "false");

      // eslint-disable-next-line no-new-func
      const exprFn = new Function("x", `return (${toJs(expr)})`);
      const condFn = cond.trim()
        // eslint-disable-next-line no-new-func
        ? new Function("x", `return (${toJs(cond)})`)
        : null;

      const result: unknown[] = [];
      for (const x of values) {
        if (condFn && !condFn(x)) continue;
        result.push(exprFn(x));
      }
      const trimmed = result.slice(0, 30);
      const out =
        "[" +
        trimmed.map((v) => (typeof v === "string" ? `'${v}'` : String(v))).join(", ") +
        (result.length > 30 ? ", ..." : "") +
        "]";
      return out;
    } catch {
      return "❌ erro de sintaxe";
    }
  }, [expr, iter, cond]);

  const inputCls =
    "w-full px-4 py-3 rounded-lg glass font-mono text-sm focus:outline-none focus:neon-border-green transition-all";

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <Field label="expressão" value={expr} onChange={setExpr} placeholder="x**2" cls={inputCls} />
        <Field label="iterável" value={iter} onChange={setIter} placeholder="range(10)" cls={inputCls} />
        <Field label="condição (opcional)" value={cond} onChange={setCond} placeholder="x % 2 == 0" cls={inputCls} />
      </div>

      <div className="glass rounded-2xl p-6 space-y-4 scanline relative">
        <p className="font-mono text-xs uppercase tracking-widest text-neon-cyan">fórmula</p>
        <p className="font-mono text-base sm:text-xl break-all neon-text-green">
          {formula}
        </p>
        <div className="h-px bg-[oklch(0.85_0.22_150/0.2)]" />
        <p className="font-mono text-xs uppercase tracking-widest text-neon-cyan">output</p>
        <p className="font-mono text-sm sm:text-base break-all">
          <span className="text-muted-foreground">&gt;&gt;&gt; </span>
          <span className="neon-text-cyan">{output}</span>
        </p>
      </div>

      <div className="flex flex-wrap gap-2 justify-center">
        {[
          { e: "x**2", i: "range(10)", c: "x % 2 == 0" },
          { e: "x.upper()", i: "['py', 'rb', 'js']", c: "" },
          { e: "x*10", i: "range(1, 6)", c: "x > 2" },
        ].map((p, idx) => (
          <button
            key={idx}
            onClick={() => { setExpr(p.e); setIter(p.i); setCond(p.c); }}
            className="px-3 py-1.5 rounded-full text-xs font-mono glass-cyan text-neon-cyan hover:scale-105 transition-transform"
          >
            preset {idx + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, cls }: { label: string; value: string; onChange: (v: string) => void; placeholder: string; cls: string }) {
  return (
    <label className="block">
      <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2 block">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cls}
      />
    </label>
  );
}