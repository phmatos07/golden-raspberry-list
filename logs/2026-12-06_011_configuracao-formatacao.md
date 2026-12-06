# 011 — Configuração de indentação e formatação de código

| Campo        | Valor                         |
| ------------ | ----------------------------- |
| Data         | 2026-12-06                    |
| Executor     | Claude Code (Claude Opus 5.5) |
| Status       | ✅ Concluído                  |
| Relacionados | —                             |

## Solicitação

> Estou sentindo falta uma configuração para identar o código (ex.: html, sass, ts), poderia definir uma para esse projeto

## Contexto / análise

- O projeto já tinha `.editorconfig` e `.prettierrc` mínimos e o Prettier 3.10 instalado, mas sem integração com o editor, sem scripts e sem `.prettierignore`.
- Evidência do problema: `menu.component.html` (extraído pelo humano no commit `d48b46a`) estava com 4 espaços, fora do padrão de 2. Outros 5 arquivos também falhavam no `prettier --check`.
- Decisões:
  - **Prettier como formatador único** (TS, HTML com parser `angular`, SCSS e JSON) e EditorConfig como base para qualquer editor.
  - `htmlWhitespaceSensitivity: "ignore"`: com o padrão `css`, o Prettier quebrava `<a>` inline de forma ilegível (`>Skip to content</a\n>`).
  - `singleAttributePerLine: false`: testado como `true`, deixava tags curtas verticais demais. Atributos só quebram de linha quando a tag passa de 100 colunas.
  - Markdown (`logs/`, `planos/`, `*.md`) fica fora da formatação, para não alterar transcrições literais e tabelas escritas à mão.

## Ações executadas

1. `.prettierrc`: opções explícitas (2 espaços, sem tabs, aspas simples, ponto e vírgula, `trailingComma: all`, LF, `printWidth: 100`, HTML com parser `angular`).
2. `.prettierignore` criado (`dist`, `coverage`, `.angular`, `node_modules`, `package-lock.json`, `logs`, `planos`, `*.md`).
3. `.editorconfig`: `end_of_line = lf`, alinhado ao Prettier.
4. `.vscode/settings.json` criado: Prettier como formatador padrão, formatar ao salvar, 2 espaços sem detecção automática, LF.
5. `.vscode/extensions.json`: recomendação das extensões Prettier e EditorConfig.
6. `package.json`: scripts `format` e `format:check`.
7. `npm run format` aplicado em `src/` e nos arquivos de configuração da raiz.

## Arquivos alterados

| Arquivo | Tipo de alteração | Descrição |
| ------- | ----------------- | --------- |
| `.prettierrc` | Alterado | Regras de formatação explícitas |
| `.prettierignore` | Criado | Arquivos fora da formatação |
| `.editorconfig` | Alterado | `end_of_line = lf` |
| `.vscode/settings.json` | Criado | Format on save com Prettier |
| `.vscode/extensions.json` | Alterado | Recomendações Prettier e EditorConfig |
| `package.json` | Alterado | Scripts `format` e `format:check` |
| `src/app/app.html`, `src/app/layout/menu/menu.component.html`, `src/app/layout/menu/menu.component.ts`, `src/app/layout/menu/menu.component.spec.ts`, `src/index.html`, `src/main.ts` | Alterado | Reformatados (sem mudança de lógica) |
| `angular.json`, `tsconfig.app.json`, `tsconfig.spec.json` | Alterado | Reformatados (sem mudança de conteúdo) |

## Comandos executados

```bash
npm run format
npm run format:check
npx jest
npm run build
```

## Validação

- `npm run format:check`: todos os arquivos no padrão.
- Jest: 22 testes passando.
- Build sem erros: inicial com 249,90 kB, sem mudança.

## Resultado

O projeto tem um padrão único de indentação e formatação, aplicado ao salvar no VS Code e verificável por `npm run format:check`.

## Pendências / observações

- O formato ao salvar depende da extensão `esbenp.prettier-vscode` instalada (o VS Code a sugere pelo `extensions.json`).
