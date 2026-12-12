# 026 — Plano de execução: serviço compartilhado de validação de ano

| Campo        | Valor                                            |
| ------------ | ------------------------------------------------ |
| Data         | 2026-12-12                                       |
| Executor     | Claude Code (Claude Opus 5.5) seguindo o agente `planner` |
| Status       | ✅ Concluído                                     |
| Relacionados | log 003 (plano anterior), log 025 (conclusão do plano anterior) |

## Solicitação

> @/home/phmatos07/ph-dev/golden-raspberry-list/.claude/agents/planner.agent.md
>
> Temos alguns ajustes para fazer no componente vencedores-por-ano.component (app-vencedores-por-ano) e FiltroAnoComponent, segue as alterações:
>
> Criar um serviço global na pasta shared com as regras abaixo:
> Esse serviço terá responsabilidades de abstrair regras de validação de campo do ano (ex.: 1000 a ano atual)
> Implemente um regra referente a quantidade mínima de caracteres referente a um ano (Ex.: 4 caracteres), ou seja, se um usuário digitar um número que seja menor que 4 caracteres deverá aparecer uma mensagem específica
> Implemente um regra referente a quantidade máxima de caracteres referente a um ano (Ex.: 4 caracteres), ou seja, se um usuário digitar um número que seja maior que 4 caracteres deverá aparecer uma mensagem específica
>
> vencedores-por-ano.component (app-vencedores-por-ano)
> Implemente o serviço de validação de ano
> Remova validações existente na propriedade mensagemIntervalo, pois agora será usada do serviço de validação
> A validação do campo ano só deverá aparecer mediante as seguintes interações do usuário e caso tenha algum número digitado:
> Quando o usuário clicar fora do campo;
> Quando o usuário clicar no tecla Enter;
> Quando o usuário clicar no botão submit do formulário.
> Toda nova interação deve limpar a mensagem do template, para confundir usuário
>
> FiltroAnoComponent (app-filtro-ano)
> Implemente o serviço de validação de ano
> Remova validações existente na propriedade isAnoValido, pois agora será usada do serviço de validação
> A validação do campo ano só deverá aparecer mediante as seguintes interações do usuário e caso tenha algum número digitado:
> Quando o usuário clicar fora do campo;
> Quando o usuário clicar no tecla Enter;
> Toda nova interação deve limpar a mensagem do template, para confundir usuário

## Contexto / análise

- Lidos `vencedores-por-ano.component.ts/.html/.spec.ts`, `vencedores-por-ano.const.ts`, `filtro-ano.component.ts/.html/.spec.ts`, `acessibilidade.spec.ts`, `lista-filmes.component.spec.ts` e a skill `conventions-front-end`.
- Regras atuais: vencedores 1900–2100 + inteiro + obrigatório, exibidas com `touched()`; filtro inteiro 1000–9999, exibido na hora.
- Decisões do usuário (via perguntas): faixa única de 1000 até o ano atual nos dois campos; manter `Enter a year to search.` no envio com campo vazio; manter a emissão automática do filtro.
- "Para confundir usuário" foi interpretado como "para **não** confundir o usuário".

## Ações executadas

1. Análise do código dos dois componentes e dos testes afetados.
2. Perguntas ao usuário sobre faixa de anos, campo vazio e emissão do filtro.
3. Criação do plano com 3 tarefas (serviço, vencedores-por-ano, filtro-ano).

## Arquivos alterados

| Arquivo                                       | Tipo de alteração | Descrição                  |
| --------------------------------------------- | ----------------- | -------------------------- |
| `planos/2026-12-12-servico-validacao-ano.md`  | Criado            | Plano de execução (T1–T3)  |
| `logs/2026-12-12_026_plano-servico-validacao-ano.md` | Criado     | Este log                   |
| `logs/README.md`                              | Alterado          | Entrada 026 no índice      |

## Validação

- Nenhum código-fonte foi alterado (só planejamento).

## Resultado

Plano criado com 3 tarefas sequenciais para o agente `angular-frontend`, com validação humana entre elas.

## Pendências / observações

- Mudança de comportamento: a faixa passa a ser 1000–ano atual nos dois campos (antes: 1900–2100 e 1000–9999).
