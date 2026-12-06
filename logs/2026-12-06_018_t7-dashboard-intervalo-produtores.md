# 018 — T7: painel "intervalo entre vitórias de produtores"

| Campo        | Valor                                                     |
| ------------ | --------------------------------------------------------- |
| Data         | 2026-12-06                                                |
| Executor     | Claude Code (Claude Opus 5.5) + agente `angular-frontend` |
| Status       | ⚠️ Parcial (aguardando validação humana)                  |
| Relacionados | log 017 (T6)                                              |

## Solicitação

> @golden-raspberry-list/.claude/agents/angular-frontend.md
> @golden-raspberry-list/planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md
> Tarefa anterior validada e comitada, pode atualizar o status e executar a tarefa 7 (T7  | Dashboard: painel "intervalo entre vitórias de produtores")

## Contexto / análise

- T6 validada: marcada 🟢, Status geral 6/14, log 017 marcado ✅.
- API real consultada: `max` = Matthew Vaughn (13, 2002–2015); `min` = Joel Silver (1, 1990–1991), igual ao Anexo 1.
- Como "Maximum" e "Minimum" têm a mesma estrutura, foi criado um componente de apresentação reutilizável (`TabelaIntervaloProdutoresComponent`), como pede o plano.
- A tabela é ligada ao `<h3>` com `aria-labelledby`, para o leitor de tela anunciar o nome sem repetir o texto em uma `<caption>`.

## Ações executadas

1. Status do plano: T6 🟢, T7 🟡 (tabela e seção).
2. Criação de `IntervaloProdutoresService`, `TabelaIntervaloProdutoresComponent` e `IntervaloProdutoresComponent`, com templates e estilos em arquivos próprios.
3. Inclusão de `<app-intervalo-produtores />` na posição 3 da grade e teste no dashboard.
4. Prettier só nos arquivos da tarefa; checagem de tipos, build, testes e cobertura.
5. Notas e critérios da T7 preenchidos no plano.

## Arquivos alterados

| Arquivo | Tipo de alteração | Descrição |
| ------- | ----------------- | --------- |
| `src/app/features/dashboard/paineis/intervalo-produtores/intervalo-produtores.service.ts` (+ spec) | Criado | Resource do endpoint |
| `src/app/features/dashboard/paineis/intervalo-produtores/tabela-intervalo-produtores.component.ts/.html/.scss` (+ spec) | Criado | Subtítulo + tabela de um grupo |
| `src/app/features/dashboard/paineis/intervalo-produtores/intervalo-produtores.component.ts/.html/.scss` (+ spec) | Criado | Painel com as duas tabelas |
| `src/app/features/dashboard/dashboard.component.ts/.html` | Alterado | Painel na posição 3 |
| `src/app/features/dashboard/dashboard.component.spec.ts` | Alterado | Mock do endpoint e teste da posição |
| `planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md` | Alterado | Status, notas e critérios |
| `logs/2026-12-06_017_t6-dashboard-top-estudios.md` | Alterado | Status ✅ |
| `logs/README.md` | Alterado | 017 ✅ e entrada 018 |

## Comandos executados

```bash
curl -s https://challenge.outsera.tech/api/movies/maxMinWinIntervalForProducers
npx prettier --write <arquivos da tarefa>
npx tsc --noEmit -p tsconfig.app.json && npx tsc --noEmit -p tsconfig.spec.json
npx ng build
npx jest --coverage --collectCoverageFrom='src/app/features/dashboard/**/*.ts'
```

## Validação

- 88/88 testes passando; 100% de cobertura em `src/app/features/dashboard`.
- Checagem de tipos (app e spec) e build sem erros. Chunk `dashboard-routes` com 10,08 kB; inicial com 264,37 kB.

## Resultado

Painel "Producers with longest and shortest interval between wins" implementado na posição 3 do dashboard, com as tabelas "Maximum" e "Minimum" exibindo todos os produtores de cada grupo.

## Pendências / observações

- Conferência visual com `npm start` fica com o humano.
- Nenhum commit foi realizado.
