# Lista.py: Listas em Python

Guia interativo, em português, sobre **listas em Python**: como criar, indexar, fatiar, modificar, percorrer e usar compreensões de lista.

🔗 Demonstração: _(coloque aqui o link do deploy na Vercel)_

## Conteúdo

- **Introdução** com destaque para a estrutura de listas
- **Índices e fatiamento**, com visualização passo a passo
- **Métodos de lista** (`append`, `extend`, `insert`, `remove`, `pop`, entre outros), com exemplos interativos
- **`append` x `extend`**, comparados lado a lado
- **Matrizes** (listas de listas), com visualização em grade
- **Complexidade (Big O)** das operações mais comuns
- **Compreensão de listas**, com um construtor interativo
- **Quiz** para revisar o conteúdo
- **Cheatsheet** com os principais comandos para consulta rápida

## Tecnologias

- [TanStack Start](https://tanstack.com/start) (React, roteamento e renderização no servidor)
- [React 19](https://react.dev) e [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com) e componentes no estilo [shadcn/ui](https://ui.shadcn.com)
- [Vite 8](https://vite.dev) e [Nitro](https://nitro.build) para o build e o servidor

## Como rodar localmente

Pré-requisito: **Node.js 20.19 ou superior** ([nodejs.org](https://nodejs.org)).

```bash
npm install
npm run dev
```

Abra `http://localhost:5173` no navegador.

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `.output/` |
| `npm run preview` | Testa a versão de produção localmente |
| `npm run lint` | Verifica o código com o ESLint |
| `npm run format` | Formata o código com o Prettier |

## Deploy na Vercel

1. Suba o projeto para um repositório no GitHub.
2. Na Vercel, clique em **Add New Project** e importe o repositório.
3. A Vercel detecta o TanStack Start sozinha. Clique em **Deploy**.

Pushes para a branch principal geram novas versões automaticamente.

## Estrutura

```
src/
├── components/
│   ├── lista/     # seções do guia (Hero, Quiz, BigOTable, MethodsExplorer...)
│   └── ui/        # componentes de interface reutilizáveis
├── routes/        # páginas (__root.tsx e index.tsx)
├── lib/           # funções utilitárias
├── router.tsx     # configuração do roteador
├── start.ts       # configuração do TanStack Start
└── styles.css     # estilos globais e tema
```

## Licença

Uso educacional. Defina a licença antes de publicar, se for o caso.
