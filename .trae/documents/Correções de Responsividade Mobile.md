## Objetivos
- Garantir uso confortável em telas pequenas (≤768px), sem overflow horizontal.
- Ajustar tipografia, espaçamentos e navegação para toque.
- Manter consistência visual e acessibilidade.

## Escopo e Telas
- Introdução: `src/components/IntroductionScreen.tsx:9`
- Trilha: `src/components/LearningPath.tsx:23`
- Modal de exercícios: `src/components/StageModal.tsx:19`
- Resumo do estágio: `src/components/StageSummary.tsx`
- Celebração final: `src/components/FinalCelebration.tsx:17`
- Exercícios: `src/components/stages/Stage1.tsx` … `Stage6.tsx`

## Ajustes Planejados por Tela
### IntroductionScreen
- Reduzir `p-8` para `p-4` em mobile e limitar `gap`.
- Adequar tipografia com `text-base sm:text-lg` em blocos longos.
- Garantir grid `md:grid-cols-3` para mobile em 1 coluna com `space-y-4`.

### LearningPath
- Evitar overflow horizontal do carrossel de estágios.
- Implementar container rolável horizontal com snap (`overflow-x-auto`, `snap-x snap-mandatory`) e reduzir tamanho do nó para `size-14` em mobile.
- Alternativamente, quebrar em duas linhas (`flex-wrap`) abaixo de 360px.
- Ajustar linha conectora para esconder em mobile ou adaptar por `hidden sm:block`.

### StageModal
- Trocar `p-8` por `p-4` em mobile.
- Header sticky (`sticky top-0 bg-white`) com botão fechar e progresso sempre visíveis.
- Navegação sticky no rodapé (`sticky bottom-0 bg-white`) com safe area.
- Botões com área de toque aumentada (`h-11 px-4 text-sm`) e ícones `size-4`.

### StageSummary
- Layout em coluna com cartões empilhados; evitar grades densas.
- Tipografia responsiva e barras de progresso com largura total.

### FinalCelebration
- Limitar elementos de confete em mobile e garantir que as métricas fiquem visíveis sem scroll.
- Espaçamentos menores e organização vertical.

### Exercícios Stage1–Stage6
- Garantir formulários e agrupamentos com `space-y-3` e inputs de largura total.
- Usar componentes `ui/*` com classes responsivas.

## Padrões de UI/UX
- Breakpoint de mobile: 768px (já há `useIsMobile` em `src/components/ui/use-mobile.ts:4`).
- Tipografia: `text-sm`/`text-base` em mobile; títulos `text-lg`.
- Espaços: reduzir `gap`/`p` em mobile; manter `sm:` para desktop.
- Acessibilidade: foco visível, botões com 44px mínimo de altura, navegação reachável.

## Implementação Técnica
- Aplicar classes responsivas Tailwind nas telas listadas (sem criar novos frameworks).
- Introduzir containers com `overflow-x-auto` + `snap` na Trilha.
- Tornar header e footer stickies no Modal.
- Revisar componentes `ui` apenas se necessário (reutilizar onde possível).

## Validação
- Testar em dev server com tamanhos 320/360/375/414/768.
- Verificar: ausência de scroll horizontal, legibilidade, acessibilidade de botões, fluxo sem bloqueios.
- Ajustar eventuais regressões.

## Entregáveis
- Código atualizado nas telas citadas com responsividade.
- Visual estável em mobile e tablet (≤768px).
- Sem mudanças de arquitetura; apenas ajustes de classes e layout.