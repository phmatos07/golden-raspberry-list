# 013 — Substituição do `API_BASE_URL` por variáveis de ambiente

| Campo        | Valor                                       |
| ------------ | ------------------------------------------- |
| Data         | 2026-12-06                                  |
| Executor     | Claude Code (Claude Opus 5.5)               |
| Status       | ✅ Concluído                                |
| Relacionados | log 012 (T3)                                |

## Solicitação

> Vamos substitui o api-base-url.token por variavel de ambiente, pode criar 2:
>
> Uma para produção e outra para desenvolvimento, pode usar os mesmos valores. Pois a ideia é ter o conceito montando e definido para usar em uma esteira continua no futuro

## Contexto / análise

- Foi usado o padrão de environments do Angular CLI: `environment.ts` (produção, padrão do `ng build`) e `environment.development.ts`, que o substitui via `fileReplacements` na configuração `development` (usada pelo `ng serve`).
- Os dois arquivos têm o mesmo `apiBaseUrl` (pedido do humano) e o flag `production`, para diferenciar o ambiente.
- Trade-off: o token permitia trocar a URL por DI em testes. Com o environment, os testes passam a montar a URL esperada a partir de `environment.apiBaseUrl`, e o teste de sobrescrita do token foi removido.
- A troca de arquivo ainda não aparece no bundle, porque a `FilmesApi` não é usada por nenhuma tela (tree-shaking). Ela fica verificável a partir da T5.

## Ações executadas

1. Criados `src/environments/environment.ts` e `src/environments/environment.development.ts`.
2. `angular.json`: `fileReplacements` na configuração `development`.
3. `FilmesApi` passou a usar `environment.apiBaseUrl`, sem `inject(API_BASE_URL)`.
4. Removido `src/app/api/api-base-url.token.ts`.
5. `filmes.api.spec.ts`: URL esperada derivada do environment; removido o cenário de sobrescrita do token.
6. Nota adicionada à T3 no plano e critério de URLs ajustado.

## Arquivos alterados

| Arquivo | Tipo de alteração | Descrição |
| ------- | ----------------- | --------- |
| `src/environments/environment.ts` | Criado | Produção |
| `src/environments/environment.development.ts` | Criado | Desenvolvimento |
| `angular.json` | Alterado | `fileReplacements` em `development` |
| `src/app/api/filmes.api.ts` | Alterado | Usa `environment.apiBaseUrl` |
| `src/app/api/filmes.api.spec.ts` | Alterado | URL do environment |
| `src/app/api/api-base-url.token.ts` | Removido | Substituído pelos environments |
| `planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md` | Alterado | Nota na T3 |

## Comandos executados

```bash
npx jest
npx tsc -p tsconfig.app.json --noEmit
npx tsc -p tsconfig.spec.json --noEmit
npm run build
npx ng build --configuration development
```

## Validação

- Jest: 31 testes passando.
- Type-check do app e dos specs sem erros.
- Builds de produção e de desenvolvimento sem erros.

## Resultado

A URL da API vem de variáveis de ambiente por configuração de build, prontas para uma esteira de CI/CD.

## Pendências / observações

- O README (T13) deve documentar os environments e como trocar a URL na esteira.
