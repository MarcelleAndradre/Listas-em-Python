const ROWS = [
  { op: "acessar lista[i]", code: "lista[0]", complexity: "O(1)", speed: 95, color: "green" },
  { op: "append no fim", code: "lista.append(x)", complexity: "O(1)", speed: 92, color: "green" },
  { op: "pop do fim", code: "lista.pop()", complexity: "O(1)", speed: 90, color: "green" },
  { op: "len(lista)", code: "len(lista)", complexity: "O(1)", speed: 95, color: "green" },
  { op: "buscar valor", code: "x in lista", complexity: "O(n)", speed: 35, color: "red" },
  { op: "inserir no meio", code: "lista.insert(i, x)", complexity: "O(n)", speed: 30, color: "red" },
  { op: "remover valor", code: "lista.remove(x)", complexity: "O(n)", speed: 32, color: "red" },
  { op: "ordenar", code: "lista.sort()", complexity: "O(n log n)", speed: 50, color: "yellow" },
] as const;

const colorMap: Record<string, string> = {
  green: "bg-neon-green shadow-[0_0_10px_oklch(0.88_0.24_145/0.6)]",
  yellow: "bg-[oklch(0.85_0.18_85)] shadow-[0_0_10px_oklch(0.85_0.18_85/0.5)]",
  red: "bg-[oklch(0.7_0.25_25)] shadow-[0_0_10px_oklch(0.7_0.25_25/0.5)]",
};

export function BigOTable() {
  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="grid grid-cols-12 px-5 py-3 border-b border-border font-mono text-xs uppercase tracking-widest text-muted-foreground bg-[oklch(0.14_0.02_240/0.5)]">
        <div className="col-span-4">operação</div>
        <div className="col-span-4 hidden sm:block">código</div>
        <div className="col-span-2 sm:col-span-2">big O</div>
        <div className="col-span-6 sm:col-span-2 text-right">velocidade</div>
      </div>
      {ROWS.map((row, i) => (
        <div
          key={i}
          className="grid grid-cols-12 items-center px-5 py-4 border-b border-border last:border-0 hover:bg-[oklch(0.85_0.22_150/0.05)] transition-colors"
        >
          <div className="col-span-4 text-sm">{row.op}</div>
          <div className="col-span-4 hidden sm:block font-mono text-xs text-muted-foreground">{row.code}</div>
          <div className="col-span-2 sm:col-span-2">
            <span className={`font-mono text-xs px-2 py-1 rounded ${row.color === "green" ? "neon-text-green" : row.color === "red" ? "text-[oklch(0.78_0.22_25)]" : "text-[oklch(0.85_0.18_85)]"}`}>
              {row.complexity}
            </span>
          </div>
          <div className="col-span-6 sm:col-span-2">
            <div className="h-2 rounded-full bg-[oklch(0.14_0.02_240/0.6)] overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ${colorMap[row.color]}`}
                style={{ width: `${row.speed}%` }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}