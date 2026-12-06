# 010 — Breakpoint mobile centralizado em variável global

| Campo        | Valor                         |
| ------------ | ----------------------------- |
| Data         | 2026-12-06                    |
| Executor     | Claude Code (Claude Opus 5.5) |
| Status       | ✅ Concluído                  |
| Relacionados | log 006 (T2), log 008 (BEM)   |

## Solicitação

> Verifiquei que tem algumas media queries nos componentes, poderia criar uma variavel de css global para a mediada padrão 767.98px! Assim se precisar alterar no futuro será mais facil ajustar essa medida

## Contexto / análise

- Havia três `@media (max-width: 767.98px)`: duas em `app.scss` e uma em `menu.component.scss`.
- Variáveis CSS (`--x`) não funcionam dentro de `@media`, porque o navegador ignora `var()` em media queries. Para atender o objetivo (um valor único, fácil de alterar), foi usada uma **variável SCSS global** com um **mixin**, resolvidos em tempo de build.
- O caminho `src/styles` foi adicionado a `stylePreprocessorOptions.includePaths`, para que os componentes importem com `@use 'breakpoints'`, sem caminhos relativos longos.

## Ações executadas

1. Criado `src/styles/_breakpoints.scss` com `$mobile-max: 767.98px` e o mixin `mobile`.
2. `angular.json`: `stylePreprocessorOptions.includePaths: ["src/styles"]` nas opções de build.
3. `app.scss` e `menu.component.scss`: `@use 'breakpoints' as bp;` e `@media (max-width: 767.98px)` → `@include bp.mobile`.
4. Nota adicionada à T2 no plano.

## Arquivos alterados

| Arquivo | Tipo de alteração | Descrição |
| ------- | ----------------- | --------- |
| `src/styles/_breakpoints.scss` | Criado | Variável `$mobile-max` e mixin `mobile` |
| `angular.json` | Alterado | `includePaths` com `src/styles` |
| `src/app/app.scss` | Alterado | Usa `bp.mobile` (2 ocorrências) |
| `src/app/layout/menu/menu.component.scss` | Alterado | Usa `bp.mobile` |
| `planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md` | Alterado | Nota na T2 |

## Comandos executados

```bash
npm run build
npx jest
```

## Validação

- Build sem erros (inicial com 249,90 kB, sem mudança). O bundle gerado contém as 3 regras `max-width:767.98px`.
- Jest: 22 testes passando.

## Resultado

Para alterar o breakpoint mobile, basta mudar `$mobile-max` em `src/styles/_breakpoints.scss`.

## Pendências / observações

- O plano prevê, na T5, a grade do dashboard com 1 coluna abaixo de 992 px. Quando ela for implementada, o ponto de quebra deve ser adicionado ao mesmo arquivo (ex.: `$tablet-max: 991.98px` + mixin).
