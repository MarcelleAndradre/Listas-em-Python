import { useState } from "react";
import { Check, Copy } from "lucide-react";

const ROWS = [
  { method: "append()", syntax: "lista.append(x)", desc: "Adiciona x ao final" },
  { method: "extend()", syntax: "lista.extend(iter)", desc: "Adiciona cada item de iter" },
  { method: "insert()", syntax: "lista.insert(i, x)", desc: "Insere x no índice i" },
  { method: "remove()", syntax: "lista.remove(x)", desc: "Remove a 1ª ocorrência de x" },
  { method: "pop()", syntax: "lista.pop(i=-1)", desc: "Remove e retorna o item em i" },
  { method: "sort()", syntax: "lista.sort()", desc: "Ordena in-place" },
  { method: "reverse()", syntax: "lista.reverse()", desc: "Inverte in-place" },
  { method: "count()", syntax: "lista.count(x)", desc: "Conta ocorrências de x" },
  { method: "index()", syntax: "lista.index(x)", desc: "Índice da 1ª ocorrência" },
  { method: "clear()", syntax: "lista.clear()", desc: "Esvazia a lista" },
  { method: "copy()", syntax: "lista.copy()", desc: "Cópia rasa da lista" },
  { method: "len()", syntax: "len(lista)", desc: "Retorna o tamanho" },
];

export function Cheatsheet() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (s: string) => {
    await navigator.clipboard.writeText(s);
    setCopied(s);
    setTimeout(() => setCopied(null), 1300);
  };

  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="grid grid-cols-12 px-5 py-3 border-b border-border font-mono text-xs uppercase tracking-widest text-muted-foreground bg-[oklch(0.14_0.02_240/0.6)]">
        <div className="col-span-3 sm:col-span-2">método</div>
        <div className="col-span-5 sm:col-span-4">sintaxe</div>
        <div className="col-span-3 sm:col-span-5 hidden sm:block">descrição</div>
        <div className="col-span-1 text-right">copy</div>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {ROWS.map((r) => (
          <div
            key={r.method}
            className="grid grid-cols-12 items-center px-5 py-3 border-b border-border last:border-0 hover:bg-[oklch(0.85_0.22_150/0.05)] transition-colors"
          >
            <div className="col-span-3 sm:col-span-2 font-mono text-sm neon-text-green">{r.method}</div>
            <div className="col-span-5 sm:col-span-4 font-mono text-xs sm:text-sm text-foreground/80 truncate">{r.syntax}</div>
            <div className="col-span-3 sm:col-span-5 hidden sm:block text-sm text-muted-foreground">{r.desc}</div>
            <div className="col-span-1 text-right">
              <button
                onClick={() => copy(r.syntax)}
                className="p-1.5 rounded text-muted-foreground hover:text-neon-cyan transition-colors"
                aria-label={`Copiar ${r.method}`}
              >
                {copied === r.syntax ? <Check className="size-4 neon-text-green" /> : <Copy className="size-4" />}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}