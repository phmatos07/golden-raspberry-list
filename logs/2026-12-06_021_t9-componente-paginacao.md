# 021 — T9: componente compartilhado de paginação

| Campo        | Valor                                                     |
| ------------ | --------------------------------------------------------- |
| Data         | 2026-12-06                                                |
| Executor     | Claude Code (Claude Opus 5.5) + agente `angular-frontend` |
| Status       | ⚠️ Parcial (aguardando validação humana)                  |
| Relacionados | log 019 (T8); log 020 (mensagens em inglês)               |

## Solicitação

> @golden-raspberry-list/.claude/agents/angular-frontend.md
> @golden-raspberry-list/planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md
> Tarefa anterior validada e comitada, pode atualizar o status e executar a tarefa 9 (T9  | Componente compartilhado de paginação)

## Contexto / análise

- T8 validada: marcada 🟢, Status geral 8/14, log 019 marcado ✅.
- Anexo 2 consultado: faixa cinza-clara no rodapé da tabela, controles pequenos e centralizados, página atual em azul com texto branco e demais em cinza.
- O componente é só de apresentação (inputs + output). A integração com a lista fica na T10.
- Clicar na página atual não emite, para não gerar requisição repetida na T10.

## Ações executadas

1. Status do plano: T8 🟢, T9 🟡 (tabela e seção).
2. Criação de `paginacao.const.ts`, `paginacao.component.ts/.html/.scss` e spec.
3. Conferência do contraste das cores usadas.
4. Prettier só nos arquivos da tarefa; checagem de tipos, testes, cobertura e build.
5. Notas e critérios da T9 preenchidos no plano.

## Arquivos alterados

| Arquivo | Tipo de alteração | Descrição |
| ------- | ----------------- | --------- |
| `src/app/shared/components/paginacao/paginacao.const.ts` | Criado | `TAMANHO_JANELA_PAGINAS` |
| `src/app/shared/components/paginacao/paginacao.component.ts/.html/.scss` | Criado | Componente de paginação |
| `src/app/shared/components/paginacao/paginacao.component.spec.ts` | Criado | 24 testes |
| `planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md` | Alterado | Status, notas e critérios |
| `logs/2026-12-06_019_t8-dashboard-vencedores-por-ano.md` | Alterado | Status ✅ |
| `logs/README.md` | Alterado | 019 ✅ e entrada 021 |

## Comandos executados

```bash
npx prettier --write src/app/shared/components/paginacao
npx tsc --noEmit -p tsconfig.app.json && npx tsc --noEmit -p tsconfig.spec.json
npx jest --coverage --collectCoverageFrom='src/app/shared/components/paginacao/**/*.ts'
npx ng build
node -e '<cálculo de contraste WCAG>'
```

## Validação

- 126/126 testes; 100% de cobertura no componente.
- Checagem de tipos (app e spec) e build sem erros.
- Contraste: cinza na faixa 5,65:1; branco no azul 5,80:1; azul contra a faixa 4,89:1.

## Resultado

`PaginacaoComponent` pronto para ser usado como rodapé da tabela da lista de filmes (T10), com janela de 5 páginas, emissões 0-based e controles acessíveis.

## Pendências / observações

- A conferência visual contra o Anexo 2 só é possível na T10, quando o componente for usado em `/lista`.
- Nenhum commit foi realizado.
