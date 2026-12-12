# Logs de interações com IA

Esta pasta registra cada interação com o assistente de IA (Claude Code) neste projeto,
para evidenciar **o que foi solicitado** e **o que foi executado**.

## Padrão de nomenclatura

```
logs/AAAA-MM-DD_NNN_descricao-curta.md
```

| Parte             | Significado                                             | Exemplo                |
| ----------------- | ------------------------------------------------------- | ---------------------- |
| `AAAA-MM-DD`      | Data da interação                                       | `2026-12-06`           |
| `NNN`             | Sequencial global, com 3 dígitos (não reinicia por dia) | `001`                  |
| `descricao-curta` | Resumo em kebab-case, sem acentos, até ~5 palavras      | `migracao-vitest-jest` |

O sequencial global mantém a ordem cronológica ao listar os arquivos e permite
referenciar um log apenas pelo número (ex.: "ver log 001").

## Regras

1. **Um arquivo por solicitação.** Se a solicitação tiver continuação (ajuste, correção),
   crie um novo log e referencie o anterior em "Logs relacionados".
2. **A solicitação é transcrita literalmente**, sem corrigir o texto, para preservar a evidência.
3. **Registre o que foi feito de fato**, incluindo falhas, tentativas descartadas e o que ficou pendente.
4. **Nunca registre dados sensíveis** (tokens, senhas, e-mails, variáveis de ambiente).
5. Use o modelo [`_MODELO.md`](./_MODELO.md) e adicione a entrada no índice abaixo.

## Status possíveis

- ✅ **Concluído** — executado e validado.
- ⚠️ **Parcial** — executado com pendências descritas no log.
- ❌ **Não executado** — recusado, bloqueado ou cancelado (com o motivo).

## Índice

| Nº  | Data       | Solicitação                                    | Status | Log                                                     |
| --- | ---------- | ---------------------------------------------- | ------ | ------------------------------------------------------- |
| 001 | 2026-12-06 | Substituir Vitest por Jest nos testes          | ✅     | [001](./2026-12-06_001_migracao-vitest-jest.md)         |
| 002 | 2026-12-06 | Criar pasta e padrão de logs de interações     | ✅     | [002](./2026-12-06_002_criacao-pasta-logs.md)           |
| 003 | 2026-12-06 | Plano de execução: dashboard e lista de filmes | ✅     | [003](./2026-12-06_003_plano-dashboard-lista-filmes.md) |
| 004 | 2026-12-06 | Inclusão dos anexos de layout no plano         | ✅     | [004](./2026-12-06_004_anexos-no-plano.md)              |
| 005 | 2026-12-06 | T1: limpar shell, providers e rotas lazy       | ✅     | [005](./2026-12-06_005_t1-shell-providers-rotas.md)     |
| 006 | 2026-12-06 | T2: layout base e menu de navegação            | ✅     | [006](./2026-12-06_006_t2-layout-menu.md)               |
| 007 | 2026-12-06 | Regra BEM no agente angular-frontend           | ✅     | [007](./2026-12-06_007_regra-bem-agente-frontend.md)    |
| 008 | 2026-12-06 | Ajuste dos seletores CSS para BEM              | ✅     | [008](./2026-12-06_008_ajuste-bem-componentes.md)       |
| 009 | 2026-12-06 | JSDoc do skip link (pularParaConteudo)         | ✅     | [009](./2026-12-06_009_jsdoc-skip-link.md)              |
| 010 | 2026-12-06 | Breakpoint mobile em variável global           | ✅     | [010](./2026-12-06_010_breakpoint-global.md)            |
| 011 | 2026-12-06 | Configuração de indentação e formatação        | ✅     | [011](./2026-12-06_011_configuracao-formatacao.md)      |
| 012 | 2026-12-06 | T3: modelos e camada de API (FilmesApi)        | ✅     | [012](./2026-12-06_012_t3-modelos-filmes-api.md)        |
| 013 | 2026-12-06 | API_BASE_URL substituído por environments      | ✅     | [013](./2026-12-06_013_environments-api-url.md)         |
| 014 | 2026-12-06 | T4: painel e estado de requisição              | ✅     | [014](./2026-12-06_014_t4-painel-estado-requisicao.md)  |
| 015 | 2026-12-06 | T5: grade do dashboard e painel de anos        | ✅     | [015](./2026-12-06_015_t5-dashboard-anos-multiplos-vencedores.md) |
| 016 | 2026-12-06 | Templates inline extraídos para HTML           | ✅     | [016](./2026-12-06_016_templates-html-separados.md)     |
| 017 | 2026-12-06 | T6: painel top 3 estúdios                      | ✅     | [017](./2026-12-06_017_t6-dashboard-top-estudios.md)    |
| 018 | 2026-12-06 | T7: painel intervalo entre vitórias de produtores | ✅  | [018](./2026-12-06_018_t7-dashboard-intervalo-produtores.md) |
| 019 | 2026-12-06 | T8: painel vencedores por ano com busca        | ✅     | [019](./2026-12-06_019_t8-dashboard-vencedores-por-ano.md) |
| 020 | 2026-12-06 | Mensagens de erro e vazio traduzidas para inglês | ✅   | [020](./2026-12-06_020_mensagens-em-ingles.md)          |
| 021 | 2026-12-06 | T9: componente compartilhado de paginação      | ✅     | [021](./2026-12-06_021_t9-componente-paginacao.md)      |
| 022 | 2026-12-06 | T10 e T11: lista paginada com filtros          | ✅     | [022](./2026-12-06_022_t10-t11-lista-filmes.md)         |
| 023 | 2026-12-06 | T12: acabamento (cobertura, a11y, responsivo)   | ✅     | [023](./2026-12-06_023_t12-acabamento.md)              |
| 024 | 2026-12-06 | T13: README com instruções do projeto          | ✅     | [024](./2026-12-06_024_t13-readme.md)                  |
| 025 | 2026-12-06 | T14: conclusão do plano                        | ✅     | [025](./2026-12-06_025_t14-conclusao-plano.md)         |
| 026 | 2026-12-12 | Plano: serviço compartilhado de validação de ano | ✅     | [026](./2026-12-12_026_plano-servico-validacao-ano.md) |
| 027 | 2026-12-12 | T1: ValidacaoAnoService e token ANO_ATUAL | ✅     | [027](./2026-12-12_027_t1-servico-validacao-ano.md) |
| 028 | 2026-12-12 | T2: validação de ano no vencedores-por-ano | ✅     | [028](./2026-12-12_028_t2-vencedores-por-ano-validacao.md) |
| 029 | 2026-12-12 | T3: validação de ano no filtro-ano | ✅     | [029](./2026-12-12_029_t3-filtro-ano-validacao.md) |
