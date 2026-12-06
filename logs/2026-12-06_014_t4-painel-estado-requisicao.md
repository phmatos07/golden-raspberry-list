# 014 — T4: componentes compartilhados (painel e estado de requisição)

| Campo        | Valor                                                               |
| ------------ | ------------------------------------------------------------------- |
| Data         | 2026-12-06                                                          |
| Executor     | Claude Code (Claude Opus 5.5), seguindo o agente `angular-frontend` |
| Status       | ⚠️ Parcial (implementado; aguarda validação humana da T4)           |
| Relacionados | log 012 (T3), log 013 (environments), log 007 (regra BEM)           |

## Solicitação

> @golden-raspberry-list/.claude/agents/angular-frontend.md
>
> @golden-raspberry-list/planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md
>
> Tarefa anterior validada e comitada, pode atualizar o status e executar a tarefa 4 (T4  | Componentes compartilhados: painel e estado de requisição)

## Contexto / análise

- A T3 foi aprovada e virou 🟢. O "Status geral" foi para 3/14, o log 012 foi marcado como ✅ e a T4 passou a 🟡.
- Anexos 1 e 2 consultados: card branco com sombra leve; tabela com cabeçalho cinza-claro em negrito, bordas finas, fonte pequena e zebra; botão azul quadrado com lupa; campo de largura total.
- A regra BEM do agente (log 007) proíbe seletores de tag. Por isso os estilos de tabela usam elementos BEM (`tabela__cabecalho`, `tabela__celula`, `tabela__linha`) no lugar de `th`/`td`/`tr`.
- Contraste: a borda dos campos usa `#868e96` (3,32:1), porque `#dee2e6` (1,30:1) não atende o WCAG 1.4.11.

## Ações executadas

1. Status atualizado no plano e nos logs.
2. Criados `PainelComponent` e `EstadoRequisicaoComponent` (+ `estado-requisicao.const.ts` e `.scss`).
3. Estilos globais BEM em `src/styles.scss` (`painel`, `tabela`, `botao`, `campo`) e novas variáveis de cor.
4. Specs dos dois componentes.
5. Format, testes, type-check e build.
6. Critérios e notas da T4 preenchidos no plano.

## Arquivos alterados

| Arquivo | Tipo de alteração | Descrição |
| ------- | ----------------- | --------- |
| `src/app/shared/components/painel/painel.component.ts` (+ spec) | Criado | Card com título e conteúdo projetado |
| `src/app/shared/components/estado-requisicao/estado-requisicao.component.ts` (+ spec, `.scss`) | Criado | Estados carregando/erro/vazio |
| `src/app/shared/components/estado-requisicao/estado-requisicao.const.ts` | Criado | `MENSAGEM_ERRO_PADRAO` |
| `src/styles.scss` | Alterado | Blocos BEM globais e variáveis de cor |
| `planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md` | Alterado | Status T3/T4, critérios e notas |
| `logs/2026-12-06_012_t3-modelos-filmes-api.md`, `logs/README.md` | Alterado | Log 012 → ✅; índice com o 014 |

## Comandos executados

```bash
npx prettier --write src/app/shared src/styles.scss
npx jest --coverage
npx tsc -p tsconfig.app.json --noEmit
npx tsc -p tsconfig.spec.json --noEmit
npm run build
```

## Validação

- Jest: 47 testes passando, com 100% de cobertura em `src/app/shared`.
- Type-check sem erros; build sem erros (`styles.css` com 2,28 kB).

## Resultado

Os componentes de painel e de estado de requisição e os estilos globais de card, tabela, botão e campo estão prontos para os painéis do dashboard e para a lista.

## Pendências / observações

- A equivalência visual com os anexos só pode ser conferida quando os estilos forem usados (T5+).
- O erro real da API (ProblemDetail) exibe a mensagem genérica enquanto o `ErroApi` não for ajustado.
- `format:check` ainda acusa `dashboard.component.ts` e `lista-filmes.component.ts` (pendência do log 012).
