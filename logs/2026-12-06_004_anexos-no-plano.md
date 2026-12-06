# 004 — Inclusão dos anexos 1 e 2 (layouts) no plano de execução

| Campo        | Valor                                            |
| ------------ | ------------------------------------------------ |
| Data         | 2026-12-06                                       |
| Executor     | Claude Code (Claude Opus 5.5) + agente `planner` |
| Status       | ✅ Concluído                                     |
| Relacionados | log 003 (criação do plano)                       |

## Solicitação

> [2 imagens anexadas: Anexo 1 — Dashboard; Anexo 2 — Lista de filmes]
> @golden-raspberry-list/.claude/agents/planner.agent.md
> Segue os anexos que estava faltando, poderia incluir no plano

## Contexto / análise

- O plano do log 003 foi criado sem os anexos de layout. A falta deles estava registrada como premissa e como risco.
- As imagens foram salvas no projeto para que os agentes executores possam consultá-las.
- O mesmo agente `planner` foi retomado para atualizar o plano existente, sem criar outro.

## Ações executadas

1. Cópia das imagens para `planos/anexos/`.
2. Retomada do agente `planner` com a descrição detalhada dos anexos e os ajustes esperados por tarefa.
3. O agente abriu as imagens, confirmou a descrição e atualizou o plano.
4. Conferência do plano: seção de anexos, links relativos, 14 tarefas ainda 🔴 Pendente e protocolo de execução intacto.
5. Registro deste log.

## Arquivos alterados

| Arquivo                                                        | Tipo de alteração | Descrição                                  |
| -------------------------------------------------------------- | ----------------- | ------------------------------------------ |
| `planos/anexos/anexo-1-dashboard.png`                          | Criado            | Layout do dashboard                        |
| `planos/anexos/anexo-2-lista-filmes.png`                       | Criado            | Layout da lista de filmes                  |
| `planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md` | Alterado          | Anexos incorporados às premissas e tarefas |
| `logs/2026-12-06_004_anexos-no-plano.md`                       | Criado            | Este log                                   |
| `logs/README.md`                                               | Alterado          | Entrada 004 no índice                      |

## Validação

- Seção "Anexos (layouts de referência)" presente, com as duas imagens referenciadas.
- Premissa de "layout de referência conhecido" removida.
- Status geral 0/14, com todas as tarefas 🔴 Pendente.

## Resultado

O plano agora segue os anexos. Principais mudanças:

- **Layout base:** cabeçalho escuro "Frontend Angular Test", menu lateral e dashboard em grade 2x2.
- **Painéis:** títulos e colunas exatamente como no Anexo 1, com botão de busca com lupa.
- **Lista de filmes:** filtros dentro do cabeçalho da tabela, separados em `FiltroAnoComponent` e `FiltroVencedorComponent`.
- **Paginação:** botões de primeira, anterior, janela de 5 páginas, próxima e última.
- **T14:** virou a conferência final contra os anexos.

## Pendências / observações

- **Decisões do planejador que os anexos não mostram:**
  - Comportamento em telas pequenas.
  - Elementos invisíveis para acessibilidade (`h1` oculto e `aria-label`).
  - Ajuste do azul caso não passe no contraste AA.
- Nenhum commit foi realizado.
