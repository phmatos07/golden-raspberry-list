# 001 — Substituir Vitest por Jest nos testes unitários

| Campo        | Valor                         |
| ------------ | ----------------------------- |
| Data         | 2026-12-06                    |
| Executor     | Claude Code (Claude Opus 5.5) |
| Status       | ✅ Concluído                  |
| Relacionados | —                             |

## Solicitação

> Vou usar o jest para fazer os testes unitários no projeto, poderia remover a biblioteca atualmente configurada e instalar e configurar o Jest

## Contexto / análise

- O projeto (Angular 22, Node 22) usava **Vitest** pelo builder `@angular/build:unit-test`.
- Existia apenas um spec: `src/app/app.spec.ts`.
- O projeto é **zoneless** (sem `zone.js`), então o ambiente de teste precisa ser o zoneless.
- Foi escolhido o `jest-preset-angular@17`, cuja faixa de compatibilidade cobre Angular `>=20 <23` e Jest 30.
- O arquivo de configuração ficou em `.js` (CommonJS): em `.ts`, o Node 22 o carregava como ESM e falhava
  na importação de `jest-preset-angular/presets`.

## Ações executadas

1. Remoção do pacote `vitest`.
2. Instalação de `jest@30`, `jest-preset-angular@17`, `jest-environment-jsdom@30` e `@types/jest@30`.
3. Criação de `jest.config.js` com o preset CJS, `testMatch` em `src/**/*.spec.ts` e cobertura de `src/app`.
4. Criação de `setup-jest.ts` com `setupZonelessTestEnv()`.
5. Ajuste do `tsconfig.spec.json`: tipos `vitest/globals` → `jest`, inclusão do `setup-jest.ts`.
6. Remoção do target `test` do `angular.json`.
7. Novos scripts: `test`, `test:watch`, `test:coverage`.
8. Atualização da seção de testes do `README.md`.

## Arquivos alterados

| Arquivo              | Tipo de alteração | Descrição                          |
| -------------------- | ----------------- | ---------------------------------- |
| `package.json`       | Alterado          | Dependências e scripts de teste    |
| `package-lock.json`  | Alterado          | Reflexo da troca de dependências   |
| `angular.json`       | Alterado          | Removido o target `test` (Vitest)  |
| `tsconfig.spec.json` | Alterado          | Tipos do Jest e inclusão do setup  |
| `jest.config.js`     | Criado            | Configuração do Jest               |
| `setup-jest.ts`      | Criado            | Ambiente de teste Angular zoneless |
| `README.md`          | Alterado          | Instruções de execução dos testes  |

## Comandos executados

```bash
npm uninstall vitest
npm install -D jest@^30 jest-preset-angular@^17 @types/jest@^30 jest-environment-jsdom@^30
npm test
npx tsc -p tsconfig.spec.json --noEmit
npm run build
```

## Validação

- `npm test`: 1 suíte, 2 testes aprovados, sem alterar o spec existente.
- `tsc -p tsconfig.spec.json`: sem erros.
- `npm run build`: build concluído normalmente.

## Resultado

Vitest removido e Jest configurado e funcional. Os testes passam a ser executados com `npm test`.

## Pendências / observações

- `ng test` deixou de funcionar; usar `npm test`.
- `npm audit` aponta 18 vulnerabilidades moderadas no `minimatch` (dependência transitiva do Jest).
  A correção sugerida (`--force`) troca a versão do Jest, por isso não foi aplicada.
- Nenhum commit foi realizado.
