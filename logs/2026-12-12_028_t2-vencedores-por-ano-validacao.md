# 028 — T2: ValidacaoAnoService no VencedoresPorAnoComponent

| Campo        | Valor                                                              |
| ------------ | ------------------------------------------------------------------ |
| Data         | 2026-12-12                                                         |
| Executor     | Claude Code (Claude Opus 5.5) seguindo o agente `angular-frontend` |
| Status       | ✅ Concluído (aguardando validação humana da T2)                   |
| Relacionados | log 026 (plano), log 027 (T1)                                      |

## Solicitação

> @/home/phmatos07/ph-dev/golden-raspberry-list/.claude/agents/angular-frontend.md
>
> Atualize o status da tarefa anterior para concluído e implemente a tarefa T2 | Aplicar o serviço no `VencedoresPorAnoComponent`

## Contexto / análise

- Com a aprovação do usuário, a T1 foi marcada como 🟢 e o status geral passou para 1/3.
- A exibição da mensagem deixou de depender de `touched()`, porque o campo continua tocado durante a redigitação e a mensagem precisa sumir.
- No navegador, o Enter dispara o `submit` do `<form>`, que já chama `exibirValidacao()`.

## Ações executadas

1. Atualizei o plano: T1 em 🟢, T2 em 🟡 e status geral 1/3.
2. Troquei as regras locais do componente pelo `ValidacaoAnoService` e adicionei o controle de visibilidade da mensagem.
3. Adicionei os eventos `submit`, `blur` e `input` no template.
4. Removi `vencedores-por-ano.const.ts`, que ficou sem uso.
5. Atualizei `vencedores-por-ano.component.spec.ts` e `acessibilidade.spec.ts`.
6. Rodei testes, type-check, build e prettier, e preenchi as notas da T2.

## Arquivos alterados

| Arquivo | Tipo de alteração | Descrição |
| ------- | ----------------- | --------- |
| `src/app/features/dashboard/paineis/vencedores-por-ano/vencedores-por-ano.component.ts` | Alterado | Usa o serviço; controle de visibilidade |
| `src/app/features/dashboard/paineis/vencedores-por-ano/vencedores-por-ano.component.html` | Alterado | Eventos `submit`, `blur` e `input` |
| `src/app/features/dashboard/paineis/vencedores-por-ano/vencedores-por-ano.component.spec.ts` | Alterado | Novos casos de validação e exibição |
| `src/app/features/dashboard/paineis/vencedores-por-ano/vencedores-por-ano.const.ts` | Removido | Constantes 1900/2100 sem uso |
| `src/app/acessibilidade.spec.ts` | Alterado | `1800` → `999` |
| `planos/2026-12-12-servico-validacao-ano.md` | Alterado | Status T1/T2 e notas da T2 |

## Comandos executados

```bash
npx jest src/app/features/dashboard/paineis/vencedores-por-ano src/app/acessibilidade.spec.ts
npm test
npx tsc --noEmit -p tsconfig.spec.json
npx ng build
npx prettier --check "src/**/*.{ts,html}"
```

## Validação

- 24 suítes e 192 testes passando; type-check e build sem erros; formatação ok.

## Resultado

O painel "List movie winners by year" usa o serviço compartilhado. A mensagem aparece só no blur com valor ou no submit (Enter/botão) e some a cada nova digitação.

## Pendências / observações

- A T2 continua 🟡 até a aprovação humana.
- Não há teste unitário específico do Enter (o jsdom não dispara o submit nativo); o caminho está coberto pelos testes de submit.
