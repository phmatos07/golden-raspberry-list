# 007 — Regra de convenção BEM no agente `angular-frontend`

| Campo        | Valor                          |
| ------------ | ------------------------------ |
| Data         | 2026-12-06                     |
| Executor     | Claude Code (Claude Opus 5.5)  |
| Status       | ✅ Concluído                   |
| Relacionados | log 006 (T2)                   |

## Solicitação

> @golden-raspberry-list/.claude/agents/angular-frontend.md coloque um regra nesse agente para trabalhar com a convenção BEM na driagramação dos seletores CSS

## Contexto / análise

- O agente falava só em "SCSS seguindo metodologia do projeto", sem definir qual metodologia.
- A regra segue a convenção do projeto: nomes em português e kebab-case, com o bloco derivado do seletor do componente sem o prefixo `app-`.
- Ficaram registradas as exceções necessárias: utilitários e reset globais em `src/styles.scss` e o `:host`.

## Ações executadas

1. Etapa "Estilos" da seção "3. Implementação" passou a citar a convenção BEM.
2. Nova subseção "Estilos (CSS/SCSS) — Convenção BEM" em "Boas Práticas de Implementação", com formato, nomes, bloco por componente, proibição de elementos encadeados, modificadores para estado (incluindo `routerLinkActive`), especificidade, aninhamento SCSS, exceções e um exemplo.
3. Novo item de BEM no "Checklist de Qualidade".

## Arquivos alterados

| Arquivo | Tipo de alteração | Descrição |
| ------- | ----------------- | --------- |
| `.claude/agents/angular-frontend.md` | Alterado | Regra BEM e item no checklist |

## Validação

- Leitura do arquivo final: frontmatter intacto e seções na ordem.

## Resultado

O agente `angular-frontend` passa a exigir BEM em todos os seletores CSS/SCSS de componentes.

## Pendências / observações

- O código da T2 (ainda 🟡) usa classes que não seguem BEM, como `menu-lista`, `menu-link`, `ativo`, `cabecalho` e `link-pular`. Ele não foi alterado nesta solicitação.
