# 003 — Plano de execução: dashboard e lista de filmes (Golden Raspberry Awards)

| Campo        | Valor                                            |
| ------------ | ------------------------------------------------ |
| Data         | 2026-12-06                                       |
| Executor     | Claude Code (Claude Opus 5.5) + agente `planner` |
| Status       | ✅ Concluído                                     |
| Relacionados | log 001 (Jest), log 002 (padrão de logs)         |

## Solicitação

> @golden-raspberry-list/.claude/agents/planner.agent.md
>
> ## Objetivo:
>
> Desenvolver uma interface para possibilitar a leitura da lista de indicados e vencedores da categoria Pior Filme do Golden Raspberry
>
> Awards. A aplicação deverá ser composta por 2 views:
>
> - Dashboard;
> - Lista de todos os filmes.
>
> A página deve possuir um menu com links para as views.
> Os dados serão obtidos através de uma API disponibilizada em https://challenge.outsera.tech/api/movies.
> O detalhamento pode ser obtido na seção Formato da API. Deve-se também criar testes unitários e incluir um arquivo readme com as instruções para rodar o projeto.
>
> Informações detalhadas da API se encontram no item 4 deste documento, ou em:
>
> - OpenAPI: https://challenge.outsera.tech/v3/api-docs
> - Swagger UI: https://challenge.outsera.tech/swagger-ui/index.html
>
> ## 2.Requisitos do Sistema
>
> 1. O dashboard deve ser criado conforme especificado pelo anexo 1 (ver página de anexos) e deverá ser composto por 4 painéis com os seguintes requisitos:
>
> - Mostrar em uma tabela os anos que tiveram mais de um vencedor;
> - Mostrar em uma tabela os três estúdios com mais vitórias;
> - Mostrar em tabelas os produtores com maior e menor intervalo entre vitórias;
> - Exibir em tabela os vencedores de determinado ano selecionado através de um campo de busca.
>
> 2. A view que lista todos os filmes conforme especificado pelo anexo 2 (ver página de anexos). Deverá possuir paginação e conter ainda dois filtros:
>
> - Por ano;
> - Por vencedor.
>
> 3. Criar testes unitários de todas as funcionalidades.

## Contexto / análise

- O usuário indicou o agente `planner` para planejar a demanda.
- O agente `planner` não tem acesso à web. Por isso, a especificação da API foi obtida antes
  (OpenAPI em `/v3/api-docs` e chamadas reais aos endpoints) e entregue ao agente.
- Endpoints identificados: `/api/movies` (paginado, filtros `year` e `winner`), `/api/movies/{id}`,
  `/yearsWithMultipleWinners`, `/studiosWithWinCount`, `/maxMinWinIntervalForProducers` e `/winnersByYear`.
- Os anexos 1 e 2 (layouts) não foram fornecidos e foram tratados como premissa e risco.

## Ações executadas

1. Leitura da definição do agente `.claude/agents/planner.agent.md`.
2. Consulta da especificação OpenAPI e de respostas reais da API.
3. Acionamento do agente `planner` com a demanda, o estado do projeto e a especificação da API.
4. Conferência do plano gerado (arquivo criado e quadro de status com 14 tarefas).
5. Registro deste log.

## Arquivos alterados

| Arquivo                                                        | Tipo de alteração | Descrição                        |
| -------------------------------------------------------------- | ----------------- | -------------------------------- |
| `planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md` | Criado            | Plano de execução com 14 tarefas |
| `logs/2026-12-06_003_plano-dashboard-lista-filmes.md`          | Criado            | Este log                         |
| `logs/README.md`                                               | Alterado          | Entrada 003 no índice            |

## Validação

- Plano gerado em arquivo único, com quadro de status (T1 a T14, todas 🔴 Pendente) e protocolo de execução.
- Nenhum código-fonte foi alterado.

## Resultado

Plano com 14 tarefas: 13 para o agente `angular-frontend` e 1 para validação humana (T14).
Cobre a fundação (rotas, menu, camada de API), os quatro painéis do dashboard, a lista paginada
com filtros, o acabamento (acessibilidade e cobertura de testes) e o README.

## Pendências / observações

- **Premissas a confirmar pelo usuário:**
  - Layout baseado no padrão conhecido do desafio, já que os anexos 1 e 2 não foram fornecidos.
  - Textos da interface em inglês e nomes no código em português.
  - SCSS próprio, sem biblioteca de UI.
  - Página da lista com 15 itens.
- **Riscos:**
  - CORS da API pública ao chamar de `localhost`; a saída prevista é um `proxy.conf.json`.
  - Instabilidade da API externa (afeta só a validação manual).
  - Limite de 4 kB de estilo por componente.
- Nenhum commit foi realizado.
