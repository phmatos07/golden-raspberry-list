# 029 — T3: ValidacaoAnoService no FiltroAnoComponent

| Campo        | Valor                                                              |
| ------------ | ------------------------------------------------------------------ |
| Data         | 2026-12-12                                                         |
| Executor     | Claude Code (Claude Opus 5.5) seguindo o agente `angular-frontend` |
| Status       | ✅ Concluído (aguardando validação humana da T3)                   |
| Relacionados | log 026 (plano), log 027 (T1), log 028 (T2)                        |

## Solicitação

> @"/home/phmatos07/ph-dev/golden-raspberry-list/planos/2026-12-12-servico-validacao-ano.md"
>
> @/home/phmatos07/ph-dev/golden-raspberry-list/.claude/agents/angular-frontend.md
>
> Atualize o status da tarefa anterior para concluído e implemente a tarefa T3 | Aplicar o serviço no `FiltroAnoComponent`

## Contexto / análise

- Com a aprovação do usuário, a T2 foi marcada como 🟢 e o status geral passou para 2/3.
- A emissão do filtro (debounce de 400 ms, só com valor válido) não mudou. Só a exibição da mensagem passou a depender de blur ou Enter.
- O helper `digitar` do `acessibilidade.spec.ts` já dispara `blur` desde a T2, então o passo 7 da T3 não exigiu alteração.

## Ações executadas

1. Atualizei o plano: T2 em 🟢, T3 em 🟡 e status geral 2/3.
2. Troquei `isAnoValido` pelo `ValidacaoAnoService` e adicionei o controle de visibilidade da mensagem.
3. Adicionei os eventos `blur`, `keydown.enter` e `input` no template.
4. Reescrevi os testes de validação de `filtro-ano.component.spec.ts`, com `ANO_ATUAL` fixado em 2026.
5. Rodei testes, type-check, build e prettier, e preenchi as notas da T3.

## Arquivos alterados

| Arquivo                                                               | Tipo de alteração | Descrição                                          |
| --------------------------------------------------------------------- | ----------------- | -------------------------------------------------- |
| `src/app/features/lista-filmes/filtro-ano/filtro-ano.component.ts`      | Alterado          | Usa o serviço e controla a visibilidade da mensagem |
| `src/app/features/lista-filmes/filtro-ano/filtro-ano.component.html`    | Alterado          | Eventos `blur`, `keydown.enter` e `input`           |
| `src/app/features/lista-filmes/filtro-ano/filtro-ano.component.spec.ts` | Alterado          | Novos cenários de exibição e de não emissão         |
| `planos/2026-12-12-servico-validacao-ano.md`                            | Alterado          | Status de T2/T3, critérios e notas da T3            |

## Comandos executados

```bash
npx jest src/app/features/lista-filmes
npm test
npx tsc --noEmit -p tsconfig.spec.json
npx ng build
npx prettier --check src/app/features/lista-filmes/filtro-ano planos/2026-12-12-servico-validacao-ano.md
```

## Validação

- `npm test`: 24 suítes, 202 testes, todos passando.
- `tsc` e `ng build` sem erros, `prettier --check` ok.

## Resultado

O filtro por ano usa as regras do `ValidacaoAnoService`, e a mensagem aparece só depois de blur ou Enter, sumindo a cada nova digitação. A emissão do filtro não mudou.

## Pendências / observações

- A T3 continua 🟡 até a validação humana (roteiro em "Como validar" no plano).
- O projeto não tem `ng lint` configurado.
