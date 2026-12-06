# 019 — T8: painel "vencedores por ano" com busca

| Campo        | Valor                                                     |
| ------------ | --------------------------------------------------------- |
| Data         | 2026-12-06                                                |
| Executor     | Claude Code (Claude Opus 5.5) + agente `angular-frontend` |
| Status       | ⚠️ Parcial (aguardando validação humana)                  |
| Relacionados | log 018 (T7)                                              |

## Solicitação

> @golden-raspberry-list/.claude/agents/angular-frontend.md
> @golden-raspberry-list/planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md
> Tarefa anterior validada e comitada, pode atualizar o status e executar a tarefa 8 (T8  | Dashboard: painel "vencedores por ano" com busca)

## Contexto / análise

- T7 validada: marcada 🟢, Status geral 7/14, log 018 marcado ✅.
- API do Signal Forms conferida no `node_modules` (`@angular/forms` 22.3.2): `form`, `required`, `min`, `max`, `validate`, `submit`, diretivas `[formField]` e `form[formRoot]`. O `submit` marca o campo como tocado e só roda a `action` se o formulário for válido. O `[formField]` não define `aria-invalid`, então o atributo é definido no template.
- O formulário fica no componente (é estado de apresentação); o ano buscado e o resource ficam no serviço.
- Ao rodar a suíte, apareceram 2 problemas vindos do commit da T7 (ver pendências). Não foram alterados, por estarem fora do escopo e envolverem decisão sobre texto.

## Ações executadas

1. Status do plano: T7 🟢, T8 🟡 (tabela e seção).
2. Criação de `vencedores-por-ano.const.ts`, `busca-ano.ts`, `vencedores-por-ano.service.ts` e `vencedores-por-ano.component.ts/.html/.scss`, com specs.
3. Inclusão de `<app-vencedores-por-ano />` na posição 4 da grade e teste no dashboard.
4. Prettier só nos arquivos da tarefa; checagem de tipos, build, testes e cobertura.
5. Consulta à API real (`winnersByYear?year=1990`).
6. Notas e critérios da T8 preenchidos no plano.

## Arquivos alterados

| Arquivo | Tipo de alteração | Descrição |
| ------- | ----------------- | --------- |
| `src/app/features/dashboard/paineis/vencedores-por-ano/vencedores-por-ano.const.ts` | Criado | Limites 1900–2100 |
| `src/app/features/dashboard/paineis/vencedores-por-ano/busca-ano.ts` | Criado | Modelo do formulário |
| `src/app/features/dashboard/paineis/vencedores-por-ano/vencedores-por-ano.service.ts` (+ spec) | Criado | Ano buscado, resource e `buscar` |
| `src/app/features/dashboard/paineis/vencedores-por-ano/vencedores-por-ano.component.ts/.html/.scss` (+ spec) | Criado | Painel com busca e tabela |
| `src/app/features/dashboard/dashboard.component.ts/.html` | Alterado | Painel na posição 4 |
| `src/app/features/dashboard/dashboard.component.spec.ts` | Alterado | Mock do endpoint e teste da posição |
| `planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md` | Alterado | Status, notas e critérios |
| `logs/2026-12-06_018_t7-dashboard-intervalo-produtores.md` | Alterado | Status ✅ |
| `logs/README.md` | Alterado | 018 ✅ e entrada 019 |

## Comandos executados

```bash
curl -s "https://challenge.outsera.tech/api/movies/winnersByYear?year=1990"
npx prettier --write <arquivos da tarefa>
npx tsc --noEmit -p tsconfig.app.json && npx tsc --noEmit -p tsconfig.spec.json
npx ng build
npx jest --coverage --collectCoverageFrom='src/app/features/dashboard/**/*.ts'
```

## Validação

- Testes do painel e do dashboard passando; 100% de cobertura em `src/app/features/dashboard`.
- Suíte completa: 104/105. A falha vem do commit da T7.
- `tsc` do app e build sem erros. Chunk `dashboard-routes` com 68,16 kB (17,6 kB transferidos) por causa do Signal Forms; inicial com 275,38 kB.

## Resultado

Painel "List movie winners by year" implementado na posição 4 do dashboard, com busca validada por Signal Forms (botão ou Enter) e tabela **Id | Year | Title**. A grade do Anexo 1 está completa.

## Pendências / observações

- **Vindos do commit da T7 (não alterados):**
  - import quebrado em `tabela-intervalo-produtores.component.spec.ts` após a mudança para a subpasta (falta um `../`), o que quebra o `tsc -p tsconfig.spec.json`;
  - mensagem de vazio da tabela em português (`'Não há produtores com este intervalo.'`), com o spec esperando `'No producers found'`;
  - `format:check` acusa `anos-multiplos-vencedores.component.html` e `tabela-intervalo-produtores.component.html`.
- Conferência visual e na aba Network com `npm start` fica com o humano.
- Nenhum commit foi realizado.
