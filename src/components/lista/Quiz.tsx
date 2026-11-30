import { useState } from "react";
import { Check, X, RefreshCw } from "lucide-react";

const QUESTIONS = [
  {
    q: "O que o método append() faz?",
    options: [
      "Adiciona um único item ao final da lista",
      "Adiciona vários itens ao final",
      "Remove um item da lista",
      "Inverte a ordem dos itens",
    ],
    correct: 0,
    explain: "append() adiciona exatamente UM item ao final, mesmo que esse item seja uma lista (vira aninhada).",
  },
  {
    q: "Qual é o índice do primeiro elemento de uma lista?",
    options: ["1", "0", "-1", "depende da lista"],
    correct: 1,
    explain: "Em Python (e na maioria das linguagens), índices começam em 0.",
  },
  {
    q: "Qual a diferença entre append() e extend()?",
    options: [
      "Não há diferença",
      "append() é mais rápido",
      "append() adiciona 1 item; extend() adiciona cada item de um iterável",
      "extend() só funciona com strings",
    ],
    correct: 2,
    explain: "append([1,2]) cria [..., [1,2]]. extend([1,2]) cria [..., 1, 2].",
  },
  {
    q: "O que lista[-1] retorna?",
    options: [
      "Erro",
      "O primeiro elemento",
      "O último elemento",
      "None",
    ],
    correct: 2,
    explain: "Índices negativos contam a partir do fim. -1 é o último elemento.",
  },
  {
    q: "Qual é a complexidade de lista.append(x)?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1) amortizado"],
    correct: 3,
    explain: "Adicionar no fim é O(1) amortizado — extremamente rápido.",
  },
];

export function Quiz() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = QUESTIONS[idx];

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.correct) setScore((s) => s + 1);
  };

  const next = () => {
    if (idx + 1 >= QUESTIONS.length) setDone(true);
    else { setIdx(idx + 1); setPicked(null); }
  };

  const reset = () => { setIdx(0); setPicked(null); setScore(0); setDone(false); };

  if (done) {
    const pct = Math.round((score / QUESTIONS.length) * 100);
    const msg =
      pct === 100 ? "🐍 Pythonista lendário! Acertou tudo." :
      pct >= 80 ? "🔥 Excelente! Quase perfeito." :
      pct >= 60 ? "👏 Bom trabalho. Bora revisar e voltar." :
      "📚 Sem stress — releia as seções e tenta de novo.";
    return (
      <div className="glass rounded-2xl p-10 text-center space-y-6 max-w-2xl mx-auto">
        <p className="font-mono text-sm uppercase tracking-widest text-neon-cyan">resultado final</p>
        <p className="text-6xl sm:text-7xl font-mono font-black neon-text-green">
          {score}/{QUESTIONS.length}
        </p>
        <p className="text-lg text-foreground/90">{msg}</p>
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-sm bg-neon-green text-[oklch(0.14_0.02_240)] hover:shadow-[0_0_30px_oklch(0.88_0.24_145/0.6)] transition-shadow"
        >
          <RefreshCw className="size-4" /> jogar de novo
        </button>
      </div>
    );
  }

  return (
    <div className="glass rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-muted-foreground">
          pergunta {idx + 1} / {QUESTIONS.length}
        </span>
        <span className="font-mono text-xs neon-text-cyan">score: {score}</span>
      </div>
      <div className="h-1 rounded-full bg-[oklch(0.14_0.02_240/0.6)] overflow-hidden">
        <div
          className="h-full bg-neon-green transition-all duration-500"
          style={{ width: `${((idx + (picked !== null ? 1 : 0)) / QUESTIONS.length) * 100}%` }}
        />
      </div>

      <h3 className="text-xl sm:text-2xl font-semibold leading-snug">{q.q}</h3>

      <div className="space-y-2">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.correct;
          const isPicked = i === picked;
          let style = "glass hover:neon-border-cyan hover:scale-[1.01]";
          if (picked !== null) {
            if (isCorrect) style = "neon-border-green bg-[oklch(0.88_0.24_145/0.1)]";
            else if (isPicked) style = "border border-[oklch(0.7_0.25_25)] bg-[oklch(0.7_0.25_25/0.1)]";
            else style = "glass opacity-50";
          }
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={picked !== null}
              className={`w-full text-left p-4 rounded-xl font-mono text-sm transition-all duration-300 flex items-center justify-between gap-3 ${style}`}
            >
              <span>{String.fromCharCode(65 + i)}. {opt}</span>
              {picked !== null && isCorrect && <Check className="size-5 neon-text-green" />}
              {isPicked && !isCorrect && <X className="size-5 text-[oklch(0.78_0.22_25)]" />}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="glass-cyan rounded-xl p-4 animate-fade-in-up">
          <p className="font-mono text-xs text-neon-cyan uppercase tracking-widest mb-2">
            {picked === q.correct ? "✓ correto" : "✗ revisão"}
          </p>
          <p className="text-sm text-foreground/90">{q.explain}</p>
          <button
            onClick={next}
            className="mt-4 px-5 py-2 rounded-lg font-mono text-sm bg-neon-green text-[oklch(0.14_0.02_240)] hover:shadow-[0_0_20px_oklch(0.88_0.24_145/0.6)] transition-shadow"
          >
            {idx + 1 >= QUESTIONS.length ? "ver resultado →" : "próxima →"}
          </button>
        </div>
      )}
    </div>
  );
}