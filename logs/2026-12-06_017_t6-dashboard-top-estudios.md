# 017 — T6: painel "top 3 estúdios" no dashboard

| Campo        | Valor                                       |
| ------------ | ------------------------------------------- |
| Data         | 2026-12-06                                  |
| Executor     | Claude Code (Claude Opus 5.5) + agente `angular-frontend` |
| Status       | ⚠️ Parcial (aguardando validação humana)    |
| Relacionados | log 015 (T5); log 016 (templates em HTML)   |

## Solicitação

> @golden-raspberry-list/.claude/agents/angular-frontend.md
> @golden-raspberry-list/planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md
> Tarefa anterior validada e comitada, pode atualizar o status e executar a tarefa 6 (T6  | Dashboard: painel "top 3 estúdios")

## Contexto / análise

- T5 validada: marcada 🟢, Status geral 5/14, log 015 marcado ✅. A nota da falha preexistente na T5 foi atualizada como resolvida pelo usuário.
- O padrão da T5 (componente + serviço provido no componente + `rxResource`) foi reaproveitado, com template em arquivo `.html`, como pedido no log 016.
- A regra de seleção (ordenar desc e pegar 3) ficou no serviço, como método público puro, para ser testada sem HTTP.
- A constante ficou em `top-estudios.const.ts`, como pede a convenção do projeto para constantes.

## Ações executadas

1. Status do plano: T5 🟢, T6 🟡 (tabela e seção).
2. Criação de `top-estudios.const.ts`, `top-estudios.service.ts`, `top-estudios.component.ts/.html` e specs.
3. Inclusão de `<app-top-estudios />` na posição 2 da grade e do teste correspondente no dashboard.
4. Prettier só nos arquivos da tarefa; checagem de tipos, build, testes e cobertura.
5. Consulta à API real para conferir o resultado esperado.
6. Notas e critérios da T6 preenchidos no plano.

## Arquivos alterados

| Arquivo | Tipo de alteração | Descrição |
| ------- | ----------------- | --------- |
| `src/app/features/dashboard/paineis/top-estudios/top-estudios.const.ts` | Criado | `QUANTIDADE_TOP_ESTUDIOS` |
| `src/app/features/dashboard/paineis/top-estudios/top-estudios.service.ts` (+ spec) | Criado | Seleção do top 3 e resource |
| `src/app/features/dashboard/paineis/top-estudios/top-estudios.component.ts/.html` (+ spec) | Criado | Painel com tabela Name / Win Count |
| `src/app/features/dashboard/dashboard.component.ts/.html` | Alterado | Painel na posição 2 da grade |
| `src/app/features/dashboard/dashboard.component.spec.ts` | Alterado | Mock de `listarEstudiosComVitorias` e teste da posição |
| `planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md` | Alterado | Status, notas e critérios |
| `logs/2026-12-06_015_t5-dashboard-anos-multiplos-vencedores.md` | Alterado | Status ✅ |
| `logs/README.md` | Alterado | 015 ✅ e entrada 017 |

## Comandos executados

```bash
npx prettier --write <arquivos da tarefa>
npx tsc --noEmit -p tsconfig.app.json && npx tsc --noEmit -p tsconfig.spec.json
npx ng build
npx jest --coverage --collectCoverageFrom='src/app/features/dashboard/**/*.ts'
curl -s https://challenge.outsera.tech/api/movies/studiosWithWinCount
```

## Validação

- 72/72 testes passando; 100% de cobertura em `src/app/features/dashboard`.
- Checagem de tipos (app e spec) e build sem erros. Chunk `dashboard-routes` com 7,36 kB; inicial sem alteração.
- API real: 28 estúdios; top 3 = Columbia Pictures 7, Paramount Pictures 6, Warner Bros. 5.

## Resultado

Painel "Top 3 studios with winners" implementado na posição 2 do dashboard, exibindo os 3 estúdios com mais vitórias em ordem decrescente.

## Pendências / observações

- O Anexo 1 mostra Columbia Pictures com 6 vitórias; a API hoje retorna 7. A tela segue a API.
- Conferência visual com `npm start` fica com o humano.
- Nenhum commit foi realizado.
