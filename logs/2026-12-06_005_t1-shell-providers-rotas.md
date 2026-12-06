# 005 — T1: limpar o shell e configurar providers e rotas lazy

| Campo        | Valor                                                     |
| ------------ | --------------------------------------------------------- |
| Data         | 2026-12-06                                                |
| Executor     | Claude Code (Claude Opus 5.5), seguindo o agente `angular-frontend` |
| Status       | ⚠️ Parcial (implementado; aguarda validação humana da T1) |
| Relacionados | log 003 (plano), log 004 (anexos)                         |

## Solicitação

> @golden-raspberry-list/.claude/agents/angular-frontend.md
>
> @golden-raspberry-list/planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md
>
> Leia o arquivo referente ao plano de execução, sua missção nesse momento é executar a tarefa 1 (T1 — Limpar o shell e configurar providers e rotas lazy)

## Contexto / análise

- A T1 não depende de outras tarefas e era a primeira 🔴 Pendente do plano.
- O projeto ainda tinha o template de boas-vindas do Angular CLI em `app.html` e `routes` vazio.
- Convenções aplicadas: skill `conventions-front-end` (constantes `UPPER_SNAKE_CASE` para as rotas das features, testes em português com `${Classe.name}`) e `CLAUDE.md` (sem `standalone`/`changeDetection` explícitos, template inline em componentes pequenos).
- Paleta: `#007bff` e `#6c757d` não atingem contraste AA. Foram usados `#0062cc` (5,80:1 no branco) e `#555d64` (6,02:1 no fundo do menu).

## Ações executadas

1. Status da T1 alterado para 🟡 Em desenvolvimento no plano.
2. `app.html` reduzido a `<router-outlet />`; signal `title` removida de `app.ts`; `app.scss` com estilo mínimo do host.
3. `provideHttpClient(withFetch())` adicionado em `app.config.ts`.
4. Criados `DashboardComponent` e `ListaFilmesComponent` provisórios, mais `DASHBOARD_ROUTES` e `LISTA_FILMES_ROUTES` com `title` por página.
5. `app.routes.ts`: `''` e `**` redirecionam para `dashboard`; `dashboard` e `lista` usam `loadChildren`.
6. `index.html`: `lang="pt-BR"` e título "Golden Raspberry Awards".
7. `styles.scss`: reset, variáveis de cor `--cor-*`, `:focus-visible` e `.sr-only`.
8. Testes reescritos e criados (shell, config, rotas e componentes).
9. Notas de execução e critérios de aceite preenchidos no plano.

## Arquivos alterados

| Arquivo | Tipo de alteração | Descrição |
| ------- | ----------------- | --------- |
| `src/app/app.ts` | Alterado | Remoção da signal `title` |
| `src/app/app.html` | Alterado | Shell mínimo com `<router-outlet />` |
| `src/app/app.scss` | Alterado | Estilo do host |
| `src/app/app.spec.ts` | Alterado | Testes do shell em português |
| `src/app/app.config.ts` | Alterado | `provideHttpClient(withFetch())` |
| `src/app/app.config.spec.ts` | Criado | `HttpClient` injetável e rotas registradas |
| `src/app/app.routes.ts` | Alterado | Redirects e rotas lazy |
| `src/app/app.routes.spec.ts` | Criado | Navegação e títulos via `RouterTestingHarness` |
| `src/app/features/dashboard/dashboard.component.ts` (+ spec) | Criado | Componente provisório |
| `src/app/features/dashboard/dashboard.routes.ts` | Criado | `DASHBOARD_ROUTES` |
| `src/app/features/lista-filmes/lista-filmes.component.ts` (+ spec) | Criado | Componente provisório |
| `src/app/features/lista-filmes/lista-filmes.routes.ts` | Criado | `LISTA_FILMES_ROUTES` |
| `src/index.html` | Alterado | `lang` e `<title>` |
| `src/styles.scss` | Alterado | Reset, paleta, foco visível, `.sr-only` |
| `planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md` | Alterado | Status 🟡, critérios e notas da T1 |

## Comandos executados

```bash
npx jest --coverage
npm run build
```

## Validação

- Jest: 5 suítes e 12 testes passando, com 100% de cobertura (statements, branches, functions e lines) em `src/app/**`.
- Build de produção sem erros. Lazy chunks `dashboard-routes` (384 B) e `lista-filmes-routes` (387 B); bundle inicial com 214,81 kB.

## Resultado

Shell limpo, `HttpClient` configurado e as duas features carregadas de forma lazy, com páginas provisórias e testes. A T1 fica 🟡 até a validação humana.

## Pendências / observações

- Validação manual com `npm start` (`/`, `/lista` e `/qualquer-coisa`) feita pelo humano.
- O projeto não tem `ng lint` configurado (sem ESLint).
- O aviso `TS151001` do ts-jest (`esModuleInterop`) já existia antes desta tarefa.
