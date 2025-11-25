
# Trilha de Aprendizagem — Matemática Discreta (MVP)

Este projeto é um MVP para ensinar conteúdos de Matemática Discreta por meio de trilhas de aprendizagem. A primeira trilha aborda Lógica Booleana com um percurso guiado em estágios, exercícios práticos, feedback imediato e uma celebração final quando o aluno conclui todas as etapas.

## Visão Geral

- Fluxo principal orquestrado em `src/App.tsx:1`, controlando introdução, seleção de estágios, progresso e finalização.
- Tela de introdução em `src/components/IntroductionScreen.tsx:9` para contextualizar conceitos básicos e motivação.
- Visualização da trilha e desbloqueio progressivo em `src/components/LearningPath.tsx:23`.
- Modal de exercícios com navegação e resumo em `src/components/StageModal.tsx:19`.
- Celebração final e estatísticas em `src/components/FinalCelebration.tsx:17`.
- Estágios com exercícios: `src/components/stages/Stage1.tsx` a `Stage6.tsx`.

## Tecnologias

- React 18 (SPA) com Vite.
- Vite com `@vitejs/plugin-react-swc` para build rápido em TypeScript.
- Tailwind CSS v4 pré-compilado em `src/index.css` (utilitários e tokens de tema).
- Radix UI (primitives acessíveis) e componentes de UI customizados em `src/components/ui/*`.
- Ícones com `lucide-react`.
- Gráficos com `recharts`.
- Carrossel com `embla-carousel-react`.
- Formulários com `react-hook-form`.
- Seleção de datas com `react-day-picker`.
- Toasts com `sonner`.
- Painéis redimensionáveis com `react-resizable-panels`.
- Paleta/command menu com `cmdk`.
- Drawer/modal adicional com `vaul`.
- Tema com `next-themes`.
- Utilitários de classe com `clsx` e `tailwind-merge`.

Consulte `package.json` para a lista completa de dependências.

## Requisitos

- Node.js 18+.
- Gerenciador de pacotes: Yarn ou npm.

## Como Rodar

1. Instale as dependências:
   - Com Yarn: `yarn`
   - Com npm: `npm install`

2. Ambiente de desenvolvimento:
   - Com Yarn: `yarn dev`
   - Com npm: `npm run dev`
   - O servidor local inicia com Vite e você acessa pelo endereço indicado no terminal.

3. Build de produção:
   - Com Yarn: `yarn build`
   - Com npm: `npm run build`

4. Pré-visualização do build:
   - `npx vite preview` (após o build) para servir os arquivos gerados em `dist/`.

## Estrutura de Pastas (resumo)

- `src/App.tsx`: fluxo da aplicação.
- `src/components/`: componentes da UI e das trilhas.
- `src/components/stages/`: exercícios por estágio (1 a 6).
- `src/components/ui/`: primitives e componentes reutilizáveis.
- `src/index.css`: CSS utilitário (Tailwind v4 compilado) e temas.
- `index.html`: ponto de entrada do SPA.
- `vite.config.ts`: configuração do Vite.
- `package.json`: dependências e scripts.

## Créditos

- Gabriela Vasconcelos 
- Lucas Prussak
- Gustavo Bertanha 
- Gabriel Henrique
- Nicholas Bicudo
