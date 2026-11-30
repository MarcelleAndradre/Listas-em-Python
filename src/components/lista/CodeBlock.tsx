import { useState } from "react";
import { Check, Copy } from "lucide-react";

type Token = { t: string; c?: string };

const KEYWORDS = new Set([
  "for", "in", "if", "else", "elif", "while", "def", "return", "True", "False",
  "None", "and", "or", "not", "import", "from", "as", "class", "lambda", "print",
  "range", "len", "type",
]);
const METHODS = new Set([
  "append", "extend", "insert", "remove", "pop", "sort", "reverse",
  "count", "index", "clear", "copy",
]);

function tokenize(line: string): Token[] {
  const tokens: Token[] = [];
  const re = /(#[^\n]*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+\.?\d*\b)|([a-zA-Z_]\w*)|(\s+)|([^\s\w])/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line)) !== null) {
    const [val, comment, str, num, ident, ws, sym] = m;
    if (comment) tokens.push({ t: val, c: "text-muted-foreground italic" });
    else if (str) tokens.push({ t: val, c: "text-[oklch(0.82_0.16_200)]" });
    else if (num) tokens.push({ t: val, c: "text-[oklch(0.82_0.18_60)]" });
    else if (ident) {
      if (KEYWORDS.has(val)) tokens.push({ t: val, c: "text-[oklch(0.78_0.25_350)] font-semibold" });
      else if (METHODS.has(val)) tokens.push({ t: val, c: "text-[oklch(0.88_0.24_145)] font-semibold" });
      else tokens.push({ t: val, c: "text-foreground/90" });
    } else if (ws) tokens.push({ t: val });
    else if (sym) tokens.push({ t: val, c: "text-[oklch(0.85_0.16_200)]" });
  }
  return tokens;
}

interface Props {
  code: string;
  showCopy?: boolean;
  className?: string;
}

export function CodeBlock({ code, showCopy = true, className = "" }: Props) {
  const [copied, setCopied] = useState(false);
  const lines = code.replace(/\n$/, "").split("\n");

  const onCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className={`relative group rounded-xl glass scanline overflow-hidden ${className}`}>
      <div className="flex items-center justify-between px-4 py-2 border-b border-[oklch(0.85_0.22_150/0.18)] bg-[oklch(0.14_0.02_240/0.5)]">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[oklch(0.65_0.22_25)]" />
          <span className="size-2.5 rounded-full bg-[oklch(0.82_0.18_85)]" />
          <span className="size-2.5 rounded-full bg-[oklch(0.78_0.22_145)]" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">python</span>
        {showCopy && (
          <button
            onClick={onCopy}
            className="text-muted-foreground hover:text-neon-green transition-colors p-1 rounded"
            aria-label="Copiar código"
          >
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          </button>
        )}
      </div>
      <pre className="p-4 overflow-x-auto text-sm leading-relaxed font-mono">
        {lines.map((line, i) => (
          <div key={i} className="flex">
            <span className="select-none w-8 text-right pr-3 text-muted-foreground/40 shrink-0">{i + 1}</span>
            <code className="flex-1 whitespace-pre">
              {tokenize(line).map((tok, j) => (
                <span key={j} className={tok.c}>{tok.t}</span>
              ))}
              {line.length === 0 && " "}
            </code>
          </div>
        ))}
      </pre>
    </div>
  );
}

export function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="font-mono text-sm px-1.5 py-0.5 rounded bg-[oklch(0.14_0.02_240/0.6)] text-neon-green border border-[oklch(0.85_0.22_150/0.2)]">
      {children}
    </code>
  );
}