import { useState } from "react";
import { CodeBlock } from "./CodeBlock";
import { ChevronDown } from "lucide-react";

type Method = {
  name: string;
  desc: string;
  syntax: string;
  before: string;
  after: string;
  output: string;
};

const METHODS: Method[] = [
  {
    name: "append()",
    desc: "Adiciona um único item ao final da lista.",
    syntax: "lista.append(item)",
    before: "frutas = ['maçã', 'uva']\nfrutas.append('pera')\nprint(frutas)",
    after: "['maçã', 'uva', 'pera']",
    output: "['maçã', 'uva', 'pera']",
  },
  {
    name: "extend()",
    desc: "Adiciona todos os itens de um iterável ao final.",
    syntax: "lista.extend(iteravel)",
    before: "a = [1, 2]\na.extend([3, 4])\nprint(a)",
    after: "[1, 2, 3, 4]",
    output: "[1, 2, 3, 4]",
  },
  {
    name: "insert()",
    desc: "Insere um item em uma posição específica.",
    syntax: "lista.insert(indice, item)",
    before: "a = [1, 3]\na.insert(1, 2)\nprint(a)",
    after: "[1, 2, 3]",
    output: "[1, 2, 3]",
  },
  {
    name: "remove()",
    desc: "Remove a primeira ocorrência do valor.",
    syntax: "lista.remove(valor)",
    before: "a = [1, 2, 3, 2]\na.remove(2)\nprint(a)",
    after: "[1, 3, 2]",
    output: "[1, 3, 2]",
  },
  {
    name: "pop()",
    desc: "Remove e retorna o item no índice (padrão: último).",
    syntax: "lista.pop(indice=-1)",
    before: "a = [10, 20, 30]\nx = a.pop()\nprint(a, x)",
    after: "[10, 20] 30",
    output: "[10, 20] 30",
  },
  {
    name: "sort()",
    desc: "Ordena a lista in-place (modifica a original).",
    syntax: "lista.sort(reverse=False)",
    before: "a = [3, 1, 2]\na.sort()\nprint(a)",
    after: "[1, 2, 3]",
    output: "[1, 2, 3]",
  },
  {
    name: "reverse()",
    desc: "Inverte a ordem dos elementos in-place.",
    syntax: "lista.reverse()",
    before: "a = [1, 2, 3]\na.reverse()\nprint(a)",
    after: "[3, 2, 1]",
    output: "[3, 2, 1]",
  },
  {
    name: "count()",
    desc: "Conta quantas vezes um valor aparece.",
    syntax: "lista.count(valor)",
    before: "a = [1, 2, 2, 3, 2]\nprint(a.count(2))",
    after: "3",
    output: "3",
  },
  {
    name: "index()",
    desc: "Retorna o índice da primeira ocorrência.",
    syntax: "lista.index(valor)",
    before: "a = ['a', 'b', 'c']\nprint(a.index('b'))",
    after: "1",
    output: "1",
  },
  {
    name: "clear()",
    desc: "Remove todos os itens da lista.",
    syntax: "lista.clear()",
    before: "a = [1, 2, 3]\na.clear()\nprint(a)",
    after: "[]",
    output: "[]",
  },
];

export function MethodsExplorer() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {METHODS.map((m) => {
        const isOpen = open === m.name;
        return (
          <div
            key={m.name}
            className={`glass rounded-2xl p-5 transition-all duration-300 ${
              isOpen ? "lg:col-span-3 sm:col-span-2 neon-border-green" : "hover:scale-[1.02] hover:neon-border-cyan cursor-pointer"
            }`}
            onClick={() => !isOpen && setOpen(m.name)}
          >
            <button
              onClick={(e) => { e.stopPropagation(); setOpen(isOpen ? null : m.name); }}
              className="w-full flex items-center justify-between"
            >
              <span className="font-mono text-lg font-bold neon-text-green">{m.name}</span>
              <ChevronDown className={`size-5 text-neon-cyan transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>
            <p className="mt-2 text-sm text-muted-foreground text-left">{m.desc}</p>

            {isOpen && (
              <div className="mt-5 grid lg:grid-cols-2 gap-4 animate-fade-in-up">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-neon-cyan mb-2">sintaxe</p>
                  <CodeBlock code={m.syntax} />
                  <p className="font-mono text-xs uppercase tracking-widest text-neon-cyan mt-4 mb-2">exemplo</p>
                  <CodeBlock code={m.before} />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-neon-green mb-2">output</p>
                  <div className="glass rounded-xl p-4 font-mono text-sm">
                    <span className="text-muted-foreground">&gt;&gt;&gt; </span>
                    <span className="neon-text-green">{m.output}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}