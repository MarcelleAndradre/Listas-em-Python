import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/lista/Hero";
import { Section } from "@/components/lista/Section";
import { CodeBlock, InlineCode } from "@/components/lista/CodeBlock";
import { IndexVisualizer } from "@/components/lista/IndexVisualizer";
import { MethodsExplorer } from "@/components/lista/MethodsExplorer";
import { AppendVsExtend } from "@/components/lista/AppendVsExtend";
import { ComprehensionBuilder } from "@/components/lista/ComprehensionBuilder";
import { MatrixView } from "@/components/lista/MatrixView";
import { BigOTable } from "@/components/lista/BigOTable";
import { Quiz } from "@/components/lista/Quiz";
import { Cheatsheet } from "@/components/lista/Cheatsheet";
import { ScrollProgress } from "@/components/lista/ScrollProgress";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Lista.py — Tudo sobre Listas em Python" },
      {
        name: "description",
        content:
          "Guia interativo e visual sobre Listas em Python: índices, métodos, list comprehension, matrizes, Big O e quiz. Em português.",
      },
      { property: "og:title", content: "Lista.py — Listas em Python" },
      { property: "og:description", content: "Playground interativo de Listas em Python." },
    ],
  }),
});

function Index() {
  return (
    <main className="min-h-screen text-foreground">
      <ScrollProgress />
      <Hero />

      <Section
        id="what-is"
        num="01"
        title="O que é uma Lista?"
        subtitle="Uma coleção ordenada e mutável de itens — pense numa estante de livros ou nos vagões de um trem."
      >
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="glass rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap gap-2">
              {["📘 livro", "📗 livro", "📕 livro", "📙 livro"].map((b, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className="text-3xl">{b.split(" ")[0]}</span>
                  <span className="font-mono text-xs text-muted-foreground mt-1">[{i}]</span>
                </div>
              ))}
            </div>
            <div className="h-px bg-border" />
            <ul className="space-y-2 text-sm">
              <li>✓ <span className="neon-text-green font-semibold">Ordenada</span> — cada item tem um índice fixo</li>
              <li>✓ <span className="neon-text-green font-semibold">Mutável</span> — pode adicionar, remover, alterar</li>
              <li>✓ <span className="neon-text-green font-semibold">Heterogênea</span> — mistura tipos diferentes</li>
              <li>✓ <span className="neon-text-green font-semibold">Indexável</span> — acesso direto por posição</li>
            </ul>
          </div>
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-neon-cyan">sintaxe básica</p>
            <CodeBlock code={'minha_lista = [1, "Python", 3.14, True]\n\nprint(minha_lista[0])  # 1\nprint(len(minha_lista))  # 4'} />
            <p className="text-sm text-muted-foreground">
              Use <InlineCode>[ ]</InlineCode> com vírgulas para criar. Itens podem ser de qualquer tipo.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="indexing"
        num="02"
        title="Índices na prática"
        subtitle="Passe o mouse em cada bloco para ver como acessar com índice positivo e negativo."
      >
        <IndexVisualizer />
      </Section>

      <Section
        id="methods"
        num="03"
        title="Explorador de Métodos"
        subtitle="Clique em qualquer método para expandir e ver sintaxe, exemplo e output."
      >
        <MethodsExplorer />
      </Section>

      <Section
        id="duel"
        num="04"
        title="append() vs extend()"
        subtitle="A confusão clássica. Veja a diferença com animação lado a lado."
      >
        <AppendVsExtend />
      </Section>

      <Section
        id="comprehension"
        num="05"
        title="List Comprehension Builder"
        subtitle="Monte sua compreensão de lista. A fórmula e o resultado atualizam ao vivo."
      >
        <ComprehensionBuilder />
      </Section>

      <Section
        id="matrix"
        num="06"
        title="Listas Aninhadas — Matriz"
        subtitle="Clique em uma célula. Veja como acessar com matriz[linha][coluna]."
      >
        <MatrixView />
      </Section>

      <Section
        id="bigo"
        num="07"
        title="Big O Cheatsheet"
        subtitle="A complexidade de tempo das principais operações com listas."
      >
        <BigOTable />
      </Section>

      <Section
        id="quiz"
        num="08"
        title="Mini Quiz"
        subtitle="5 perguntas rápidas. Feedback instantâneo. Sem pegadinhas (quase)."
      >
        <Quiz />
      </Section>

      <Section
        id="cheatsheet"
        num="09"
        title="Quick Reference"
        subtitle="Tudo num lugar só. Clique no ícone para copiar."
      >
        <Cheatsheet />
      </Section>

      <footer className="py-12 px-6 text-center border-t border-border">
        <p className="font-mono text-xs text-muted-foreground">
          <span className="neon-text-green">[</span> Lista.py <span className="neon-text-cyan">]</span> — feito com 🐍 e muita indentação correta
        </p>
      </footer>
    </main>
  );
}
