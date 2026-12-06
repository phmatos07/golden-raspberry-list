# 015 — T5: grade do dashboard e painel "anos com múltiplos vencedores"

| Campo        | Valor                                                               |
| ------------ | ------------------------------------------------------------------- |
| Data         | 2026-12-06                                                          |
| Executor     | Claude Code (Claude Opus 5.5), seguindo o agente `angular-frontend` |
| Status       | ⚠️ Parcial (implementado; aguarda validação humana da T5)           |
| Relacionados | log 014 (T4), log 013 (environments), log 010 (breakpoints)         |

## Solicitação

> @golden-raspberry-list/.claude/agents/angular-frontend.md
>
> @golden-raspberry-list/planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md
>
> Tarefa anterior validada e comitada, pode atualizar o status e executar a tarefa 5 (T5  | Dashboard: grade e painel "anos com múltiplos vencedores")

## Contexto / análise

- A T4 foi aprovada e virou 🟢. O "Status geral" foi para 4/14, o log 014 foi marcado como ✅ e a T5 passou a 🟡.
- `rxResource` conferido em `node_modules`: usa a opção `stream`; `value()` lança exceção em erro, daí o uso de `hasValue()`. O `HttpErrorResponse` é repassado sem embrulho.
- Nos testes, `whenStable()` espera requisições pendentes do resource. Por isso os estados intermediários usam `TestBed.tick()`.
- O `prettier --write src/app` reformatou por engano 3 arquivos fora do escopo (`estado-requisicao.component.html`, `painel.component.html` e `lista-filmes.component.ts`). As mudanças foram revertidas com `git checkout`.
- Falha preexistente: o commit da T4 trocou o padrão de `mensagemVazio` para `'Nenhum dado encontrado'` sem atualizar o spec. Não foi alterado; fica para decisão humana.

## Ações executadas

1. Status atualizado no plano e nos logs.
2. Breakpoint `tablet` (991.98px) em `_breakpoints.scss`.
3. `DashboardComponent` com `.html`/`.scss`, grade 2x2 e `h1` oculto.
4. `AnosMultiplosVencedoresService` e `AnosMultiplosVencedoresComponent`.
5. Specs do serviço, do componente e do dashboard; `app.routes.spec.ts` com `HttpClient`.
6. Type-check, build, format e cobertura; verificação dos environments nos bundles.
7. Critérios e notas da T5 no plano.

## Arquivos alterados

| Arquivo | Tipo de alteração | Descrição |
| ------- | ----------------- | --------- |
| `src/styles/_breakpoints.scss` | Alterado | `$tablet-max` + mixin `tablet` |
| `src/app/features/dashboard/dashboard.component.ts` | Alterado | Template/estilo externos, host `dashboard`, importa o painel |
| `src/app/features/dashboard/dashboard.component.html` | Criado | `h1` oculto + grade |
| `src/app/features/dashboard/dashboard.component.scss` | Criado | Grade 2x2 responsiva |
| `src/app/features/dashboard/dashboard.component.spec.ts` | Alterado | 4 testes |
| `src/app/features/dashboard/paineis/anos-multiplos-vencedores/*.service.ts` (+ spec) | Criado | `rxResource` do painel |
| `src/app/features/dashboard/paineis/anos-multiplos-vencedores/*.component.ts` (+ spec) | Criado | Painel com tabela e estados |
| `src/app/app.routes.spec.ts` | Alterado | Provê `HttpClient` para o dashboard |
| `planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md` | Alterado | Status T4/T5, critérios e notas |
| `logs/2026-12-06_014_t4-painel-estado-requisicao.md`, `logs/README.md` | Alterado | Log 014 → ✅; índice com o 015 |

## Comandos executados

```bash
npx jest --coverage
npx tsc -p tsconfig.app.json --noEmit
npx tsc -p tsconfig.spec.json --noEmit
npm run build
npx ng build --configuration development --output-path <scratchpad>
npx prettier --check src/app/features/dashboard src/app/app.routes.spec.ts src/styles
```

## Validação

- Testes da T5: todos passando, com 100% de cobertura em `src/app/features/dashboard`.
- Suíte completa: 57 de 58 passando; a falha é a preexistente do spec da T4 (confirmada com `git stash`).
- Type-check e build sem erros; environments confirmados nos bundles (dev `production: false`, prod `production: !0`).

## Resultado

O dashboard tem a grade 2x2 responsiva e o primeiro painel funcionando com dados da API e os estados carregando, erro e vazio. A T5 fica 🟡 até a validação humana.

## Pendências / observações

- Decidir o texto padrão do estado vazio ("No data found" × "Nenhum dado encontrado") e alinhar o spec da T4.
- Conferência visual com o Anexo 1 via `npm start` (sem navegador no ambiente).
