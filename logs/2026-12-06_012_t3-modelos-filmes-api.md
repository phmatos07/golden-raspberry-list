# 012 — T3: modelos e camada de API (`FilmesApi`)

| Campo        | Valor                                                               |
| ------------ | ------------------------------------------------------------------- |
| Data         | 2026-12-06                                                          |
| Executor     | Claude Code (Claude Opus 5.5), seguindo o agente `angular-frontend` |
| Status       | ⚠️ Parcial (implementado; aguarda validação humana da T3)           |
| Relacionados | log 006 (T2), log 003 (plano)                                       |

## Solicitação

> @golden-raspberry-list/.claude/agents/angular-frontend.md
>
> @golden-raspberry-list/planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md
>
> Tarefa anterior validada e comitada, pode atualizar o status e executar a tarefa 3 (Modelos e camada de API (`FilmesApi`))

## Contexto / análise

- O humano aprovou a T2. Ela passou a 🟢 Concluído, o "Status geral" foi para 2/14, o log 006 foi marcado como ✅ e a T3 passou a 🟡.
- Os endpoints reais foram conferidos por `curl`: os formatos batem com os modelos do plano, exceto o corpo de erro (ProblemDetail em vez de `{ status, timestamp, message }`).
- CORS: `access-control-allow-origin: *` no GET e no preflight, portanto sem necessidade de proxy.
- O decorador `@Service()` existe em `@angular/core` 22.3 e foi usado, conforme o `CLAUDE.md`.
- Envelopes de resposta (`Resposta*`) em arquivos próprios (uma classe por arquivo, conforme a skill de convenções).

## Ações executadas

1. Atualização de status no plano (T2 🟢, T3 🟡, 2/14) e no log 006.
2. Criação dos modelos em `src/app/model/` e de `FiltroFilmes`.
3. Criação de `API_BASE_URL` e `FilmesApi` em `src/app/api/`.
4. Criação de `filmes.api.spec.ts` (10 testes).
5. Checagem de CORS e das respostas reais por `curl`.
6. Execução de testes, type-check, build e format.
7. Notas e critérios da T3 preenchidos no plano.

## Arquivos alterados

| Arquivo | Tipo de alteração | Descrição |
| ------- | ----------------- | --------- |
| `src/app/api/api-base-url.token.ts` | Criado | Token `API_BASE_URL` com URL padrão |
| `src/app/api/filmes.api.ts` | Criado | `FilmesApi` com os 5 métodos |
| `src/app/api/filmes.api.spec.ts` | Criado | Testes com `HttpTestingController` |
| `src/app/model/filme.ts`, `pagina.ts`, `erro-api.ts` | Criado | Modelos de resposta |
| `src/app/model/ano-com-vencedores.ts`, `resposta-anos-multiplos-vencedores.ts` | Criado | Anos com múltiplos vencedores |
| `src/app/model/estudio-com-vitorias.ts`, `resposta-estudios-vitorias.ts` | Criado | Estúdios com vitórias |
| `src/app/model/produtor-com-intervalo.ts`, `resposta-intervalo-produtores.ts` | Criado | Intervalo entre vitórias de produtores |
| `src/app/model/filtro-filmes.ts` | Criado | Interface do filtro da lista |
| `planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md` | Alterado | Status, critérios e notas da T3 |
| `logs/2026-12-06_006_t2-layout-menu.md`, `logs/README.md` | Alterado | Log 006 → ✅; índice com o 012 |

## Comandos executados

```bash
curl -s "https://challenge.outsera.tech/api/movies?page=0&size=2"   # e demais endpoints
curl -s -D - -o /dev/null -H "Origin: http://localhost:4200" ".../movies/yearsWithMultipleWinners"
curl -s -D - -o /dev/null -X OPTIONS -H "Origin: http://localhost:4200" -H "Access-Control-Request-Method: GET" "..."
npx jest --coverage
npx tsc -p tsconfig.app.json --noEmit
npx tsc -p tsconfig.spec.json --noEmit
npm run build
```

## Validação

- Jest: 7 suítes e 32 testes passando. `src/app/api/**` com 100% de cobertura; total de 88%.
- Type-check do app e dos specs sem erros; build de produção sem erros.

## Resultado

A camada de acesso à API está pronta e testada, e o CORS está liberado. A T3 fica 🟡 até a validação humana.

## Pendências / observações

- Decisão humana: o formato real do erro (ProblemDetail) diverge do `ErroApi` documentado.
- `src/app/model/**` com 0% de cobertura (só tipos); sugestão de excluir do `collectCoverageFrom` na T12.
- `format:check` falha em `dashboard.component.ts` e `lista-filmes.component.ts` (efeito da config do log 011); corrigível com `npm run format`.
