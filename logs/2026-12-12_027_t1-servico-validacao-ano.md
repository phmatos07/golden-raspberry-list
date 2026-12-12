# 027 — T1: criação do ValidacaoAnoService e do token ANO_ATUAL

| Campo        | Valor                                                            |
| ------------ | ---------------------------------------------------------------- |
| Data         | 2026-12-12                                                       |
| Executor     | Claude Code (Claude Opus 5.5) seguindo o agente `angular-frontend` |
| Status       | ✅ Concluído (aguardando validação humana da T1)                 |
| Relacionados | log 026 (plano `planos/2026-12-12-servico-validacao-ano.md`)     |

## Solicitação

> @/home/phmatos07/ph-dev/golden-raspberry-list/.claude/agents/angular-frontend.md
>
> Implemente a tarefa T1	Criar ValidacaoAnoService e token ANO_ATUAL

## Contexto / análise

- Segui a T1 do plano. Os serviços existentes usam `@Service({ autoProvided: false })` porque são providos no componente. Este serviço é global, então usa `@Service()`.
- O ano atual vem do token `ANO_ATUAL` para que os testes não dependam da data.

## Ações executadas

1. Mudei a T1 para 🟡 no plano.
2. Criei as constantes, o token, a interface de erro, o serviço e o spec.
3. Rodei os testes, o type-check, o build e o prettier.
4. Preenchi as notas de execução e os critérios de aceite da T1.

## Arquivos alterados

| Arquivo                                                                  | Tipo de alteração | Descrição                                    |
| ------------------------------------------------------------------------ | ----------------- | -------------------------------------------- |
| `src/app/shared/services/validacao-ano/validacao-ano.const.ts`           | Criado            | `ANO_MINIMO` e `QUANTIDADE_DIGITOS_ANO`      |
| `src/app/shared/services/validacao-ano/ano-atual.token.ts`               | Criado            | Token `ANO_ATUAL`                            |
| `src/app/shared/services/validacao-ano/erro-validacao-ano.ts`            | Criado            | Interface `ErroValidacaoAno`                 |
| `src/app/shared/services/validacao-ano/validacao-ano.service.ts`         | Criado            | `ValidacaoAnoService.validar`                |
| `src/app/shared/services/validacao-ano/validacao-ano.service.spec.ts`    | Criado            | 13 testes unitários                          |
| `planos/2026-12-12-servico-validacao-ano.md`                             | Alterado          | T1 em 🟡, critérios e notas de execução      |

## Comandos executados

```bash
npx jest src/app/shared/services/validacao-ano
npm test
npx tsc --noEmit -p tsconfig.spec.json
npx ng build
npx prettier --check src/app/shared/services/validacao-ano
```

## Validação

- 13/13 testes do serviço; suíte completa com 24 suítes e 187 testes passando.
- Type-check e build sem erros; formatação ok.

## Resultado

Serviço global de validação de ano criado e testado. Nenhum componente foi alterado.

## Pendências / observações

- A T1 continua 🟡 até a aprovação humana.
- O projeto não tem `ng lint` configurado.
