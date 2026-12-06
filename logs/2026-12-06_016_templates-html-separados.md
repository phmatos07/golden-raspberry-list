# 016 — Templates inline extraídos para arquivos HTML

| Campo        | Valor                                    |
| ------------ | ---------------------------------------- |
| Data         | 2026-12-06                               |
| Executor     | Claude Code (Claude Opus 5.5)            |
| Status       | ✅ Concluído                             |
| Relacionados | log 015 (T5); log 011 (formatação)       |

## Solicitação

> gosto de trabalhar com html separado e não integrado no template. Poderia criar html especifico para cada componente que está dessa forma

## Contexto / análise

- Busca por `template:` em `src/app`, fora dos specs: 2 componentes com template inline.
  - `AnosMultiplosVencedoresComponent` (T5).
  - `ListaFilmesComponent` (placeholder da T1).
- `painel`, `estado-requisicao` e `menu` já tinham sido extraídos pelo usuário.

## Ações executadas

1. Template de cada componente movido, sem alterar o conteúdo, para `<nome>.component.html`; `template` trocado por `templateUrl`.
2. Prettier aplicado só nos arquivos tocados. Também foi adicionada a quebra de linha final que faltava em `dashboard.component.html` (T5).
3. Checagem de tipos, build e testes.

## Arquivos alterados

| Arquivo                                                                                   | Tipo de alteração | Descrição                    |
| ----------------------------------------------------------------------------------------- | ----------------- | ---------------------------- |
| `src/app/features/dashboard/paineis/anos-multiplos-vencedores/anos-multiplos-vencedores.component.html` | Criado | Template do painel |
| `src/app/features/dashboard/paineis/anos-multiplos-vencedores/anos-multiplos-vencedores.component.ts`   | Alterado | `templateUrl` |
| `src/app/features/lista-filmes/lista-filmes.component.html`                               | Criado            | Template do placeholder      |
| `src/app/features/lista-filmes/lista-filmes.component.ts`                                 | Alterado          | `templateUrl`                |
| `src/app/features/dashboard/dashboard.component.html`                                    | Alterado          | Quebra de linha final        |

## Comandos executados

```bash
npx prettier --write <arquivos alterados>
npx tsc --noEmit -p tsconfig.app.json
npx ng build
npx jest
```

## Validação

- Checagem de tipos e build sem erros.
- 58/58 testes passando.
- Não há mais `template:` inline em componentes de `src/app`.

## Resultado

Todos os componentes do projeto passam a usar arquivo HTML próprio.

## Pendências / observações

- `npm run format:check` ainda acusa `painel.component.html` e `estado-requisicao.component.html` (extraídos pelo usuário). Não foram alterados; basta `npm run format` se quiser padronizar.
- Sugestão: registrar no agente `angular-frontend` a regra "sempre `templateUrl`, nunca template inline".
- Nenhum commit foi realizado.
