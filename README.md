# Golden Raspberry Awards — Dashboard e Lista de Filmes

Aplicação Angular que consome a API pública do desafio Outsera para exibir os indicados e os vencedores da categoria **Pior Filme** do Golden Raspberry Awards (o "Framboesa de Ouro").

A aplicação tem duas telas, acessíveis pelo menu lateral:

- **Dashboard** (`/dashboard`), com 4 painéis:
  1. **List years with multiple winners:** anos com mais de um vencedor.
  2. **Top 3 studios with winners:** os três estúdios com mais vitórias.
  3. **Producers with longest and shortest interval between wins:** produtores com o maior e o menor intervalo entre duas vitórias (tabelas "Maximum" e "Minimum").
  4. **List movie winners by year:** busca dos vencedores de um ano informado.
- **Lista de filmes** (`/lista`): tabela paginada no servidor (15 filmes por página), com filtro por ano e filtro por vencedor no cabeçalho da tabela.

Todas as tabelas tratam os estados de carregando, erro e vazio. A interface está em inglês, como nos layouts de referência.

## Pré-requisitos

| Ferramenta | Versão                                                                  |
| ---------- | ----------------------------------------------------------------------- |
| Node.js    | `^22.22.3`, `^24.15.0` ou `>=26` (exigência do Angular 22)              |
| npm        | 10 (o projeto declara `npm@10.9.8` no campo `packageManager`)           |

Confira as versões instaladas:

```bash
node -v
npm -v
```

Não é preciso instalar o Angular CLI globalmente: os scripts usam a versão local do projeto.

## Instalação

```bash
npm install
```

Para reproduzir exatamente as versões do `package-lock.json` (por exemplo, num clone limpo ou numa esteira de CI), use `npm ci`.

## Scripts disponíveis

Todos os comandos abaixo estão definidos em `package.json` e são executados na raiz do projeto.

| Comando                 | O que faz                                                                    |
| ----------------------- | ---------------------------------------------------------------------------- |
| `npm start`             | Sobe o servidor de desenvolvimento em `http://localhost:4200`                |
| `npm run build`         | Gera o build de produção em `dist/golden-raspberry-list/`                    |
| `npm run watch`         | Gera o build de desenvolvimento e refaz a cada alteração                     |
| `npm test`              | Roda todos os testes unitários uma vez                                       |
| `npm run test:watch`    | Roda os testes em modo observação, refazendo a cada alteração                |
| `npm run test:coverage` | Roda os testes com relatório de cobertura e valida o limite mínimo de 80%    |
| `npm run format`        | Formata o código com o Prettier (`.ts`, `.html`, `.scss` e `.json`)          |
| `npm run format:check`  | Só verifica a formatação, sem alterar arquivos (útil antes de um commit)     |

### Rodar a aplicação

```bash
npm start
```

Abra `http://localhost:4200`. A rota raiz redireciona para `/dashboard`, e qualquer rota desconhecida também. A página recarrega sozinha quando um arquivo é alterado.

### Testes

Os testes unitários usam **Jest** com `jest-preset-angular`.

```bash
npm test                 # executa uma vez
npm run test:watch       # modo observação
npm test -- lista-filmes # só os testes cujo caminho contém "lista-filmes"
```

### Cobertura de testes

```bash
npm run test:coverage
```

- O comando falha se qualquer métrica (statements, branches, functions ou lines) ficar abaixo de **80%** (`coverageThreshold` em `jest.config.js`).
- O relatório em HTML fica em `coverage/lcov-report/index.html`.
- A pasta `src/app/model/` fica fora da conta: ela só tem as classes que descrevem os dados da API, sem lógica.

O projeto também tem um teste de acessibilidade automatizado (`src/app/acessibilidade.spec.ts`), que roda o **AXE** nas duas telas. Ele faz parte do `npm test`.

### Build

```bash
npm run build
```

Os arquivos otimizados ficam em `dist/golden-raspberry-list/browser/`, prontos para serem servidos por qualquer servidor de arquivos estáticos. O build falha se os limites de tamanho (budgets do `angular.json`) forem ultrapassados.

### Formatação

O projeto usa **Prettier** (`.prettierrc`) e **EditorConfig** (`.editorconfig`). No VS Code, as extensões recomendadas estão em `.vscode/extensions.json`, e a formatação ao salvar já vem configurada.

```bash
npm run format        # corrige
npm run format:check  # só verifica
```

## API consumida

- **URL base:** `https://challenge.outsera.tech/api`
- **Documentação (Swagger):** https://challenge.outsera.tech/swagger-ui/index.html

| Endpoint                                     | Uso na aplicação                                  |
| -------------------------------------------- | ------------------------------------------------- |
| `GET /movies?page&size&year&winner`          | Lista de filmes paginada, com filtros opcionais   |
| `GET /movies/yearsWithMultipleWinners`       | Painel de anos com mais de um vencedor            |
| `GET /movies/studiosWithWinCount`            | Painel dos 3 estúdios com mais vitórias           |
| `GET /movies/maxMinWinIntervalForProducers`  | Painel de intervalo entre vitórias de produtores  |
| `GET /movies/winnersByYear?year`             | Painel de vencedores por ano                      |

A API libera CORS para qualquer origem, então não é preciso proxy no desenvolvimento.

### Trocar a URL da API

A URL base vem dos arquivos de ambiente (environments) do Angular:

| Arquivo                                      | Usado em                                              |
| -------------------------------------------- | ----------------------------------------------------- |
| `src/environments/environment.ts`            | `npm run build` (produção, configuração padrão)       |
| `src/environments/environment.development.ts` | `npm start` e `npm run watch` (desenvolvimento)       |

Para apontar para outra API, altere `apiBaseUrl` no arquivo do ambiente desejado:

```ts
export const environment = {
  production: false,
  apiBaseUrl: 'https://challenge.outsera.tech/api',
};
```

A troca do arquivo de desenvolvimento pelo de produção é feita pelo `fileReplacements` do `angular.json`. Hoje os dois ambientes usam a mesma URL; a separação já deixa o projeto preparado para uma esteira de CI/CD.

## Estrutura de pastas

```
src/
├── app/
│   ├── api/                  # FilmesApi: comunicação HTTP com a API
│   ├── model/                # Contratos de dados da API (Filme, Pagina, etc.)
│   ├── layout/menu/          # Menu lateral de navegação
│   ├── shared/components/    # Componentes reutilizáveis: painel, estado-requisicao, paginacao
│   ├── features/
│   │   ├── dashboard/        # Tela do dashboard e seus 4 painéis (paineis/)
│   │   └── lista-filmes/     # Tela da lista de filmes e seus filtros
│   ├── app.ts / app.html     # Shell: cabeçalho, menu e área de conteúdo
│   ├── app.routes.ts         # Rotas com carregamento sob demanda (lazy loading)
│   └── acessibilidade.spec.ts # Teste AXE das duas telas
├── environments/             # URL da API por ambiente
├── styles/_breakpoints.scss  # Pontos de quebra do layout responsivo
└── styles.scss               # Cores, reset e estilos globais (tabela, botão, campo, painel)
planos/                       # Plano de execução do projeto (ver seção abaixo)
logs/                         # Registro das interações com IA (ver seção abaixo)
```

## Tecnologias e decisões principais

- **Angular 22** com componentes standalone, detecção de mudanças OnPush (padrão da versão) e sem Zone.js (zoneless).
- **Signals** para o estado das telas, e `rxResource` para as chamadas à API, com os estados de carregando, erro e valor.
- **Signal Forms** (`@angular/forms/signals`) nos campos de busca e de filtro por ano, com validação.
- **Rotas com lazy loading:** cada tela é carregada só quando acessada.
- **Organização por funcionalidade:** cada painel tem o próprio componente e serviço; a comunicação HTTP fica centralizada na `FilmesApi`.
- **Paginação no servidor:** a página começa em 0 na API e é exibida a partir de 1 na tela.
- **SCSS próprio, sem biblioteca de UI**, com classes no padrão **BEM** em português (ex.: `menu__link--ativo`).
- **Acessibilidade (WCAG AA):** link "Skip to content", títulos e tabelas semânticos, nomes acessíveis em campos e botões de ícone, `aria-current` no menu e na paginação, foco visível e contraste verificado.
- **Jest** para os testes unitários, com `axe-core` para a verificação automática de acessibilidade.
- Nomes de código de negócio em português (ex.: `ListaFilmesService`, `filtrarPorAno`); textos da interface em inglês.

## Pasta `planos/`

Guarda o plano de execução que guiou o desenvolvimento:

- [`planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md`](planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md): objetivo, escopo, premissas, arquitetura e a divisão do trabalho em **14 tarefas** (T1 a T14). Cada tarefa tem contexto, arquivos envolvidos, passos, critérios de aceite, forma de validar e notas de execução.
- O **quadro de status** no início do plano mostra o andamento de cada tarefa: 🔴 Pendente, 🟡 Em desenvolvimento e 🟢 Concluído. Uma tarefa só passa para 🟢 depois da validação humana.
- A seção **"Protocolo de execução"**, no fim do plano, define como os agentes executam as tarefas: uma por vez, com validação humana entre elas.
- [`planos/anexos/`](planos/anexos/): layouts de referência das telas (`anexo-1-dashboard.png` e `anexo-2-lista-filmes.png`).

## Pasta `logs/`

Registra cada interação com o assistente de IA (Claude Code) no projeto, para deixar evidente **o que foi pedido** e **o que foi feito**:

- Um arquivo por solicitação, no padrão `logs/AAAA-MM-DD_NNN_descricao-curta.md`, em que `NNN` é um número sequencial global (permite citar "log 015", por exemplo).
- Cada log traz a solicitação transcrita literalmente, a análise, as ações executadas, os arquivos alterados, a validação e as pendências.
- [`logs/README.md`](logs/README.md) explica as regras e tem o **índice** de todos os logs, com o status de cada um.
- [`logs/_MODELO.md`](logs/_MODELO.md) é o modelo usado para criar um log novo.
- A obrigação de registrar está no `CLAUDE.md` do projeto. Os logs nunca incluem dados sensíveis.

Os logs e o plano se complementam: as notas de cada tarefa do plano citam o log da execução correspondente.
