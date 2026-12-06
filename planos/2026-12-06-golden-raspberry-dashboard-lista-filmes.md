# Plano: Golden Raspberry Awards — Dashboard e Lista de Filmes

> **Criado em:** 2026-12-06 · **Origem:** prompt (demanda do usuário + especificação da API levantada em https://challenge.outsera.tech/v3/api-docs) + anexos `planos/anexos/anexo-1-dashboard.png` e `planos/anexos/anexo-2-lista-filmes.png`
> **Status geral:** 14/14 concluídas

## Objetivo
Entregar uma aplicação Angular com duas views (Dashboard e Lista de filmes), acessíveis por um menu, que consome a API pública `https://challenge.outsera.tech/api/movies` para exibir indicados e vencedores da categoria Pior Filme do Golden Raspberry Awards. A entrega inclui testes unitários (Jest) de todas as funcionalidades e um README com instruções para rodar o projeto.

## Escopo
- **Inclui:**
  - Layout base com cabeçalho e menu com links para **Dashboard** e **Lista**.
  - Roteamento com lazy loading das duas views.
  - Camada de acesso à API (modelos tipados + serviço HTTP) para os endpoints usados.
  - Dashboard com 4 painéis:
    1. Anos com mais de um vencedor (tabela).
    2. Top 3 estúdios com mais vitórias (tabela).
    3. Produtores com maior e menor intervalo entre vitórias (duas tabelas).
    4. Vencedores de um ano informado em campo de busca (tabela).
  - Lista de filmes paginada (paginação no servidor) com filtros por ano e por vencedor.
  - Estados de carregamento, erro e vazio em todas as tabelas.
  - Testes unitários Jest de componentes, serviços e da camada de API.
  - README atualizado com instruções de instalação, execução, testes e build.
- **Não inclui:**
  - Endpoint `GET /api/movies/{id}` (não há tela de detalhe na demanda).
  - Testes end-to-end.
  - Sincronização de filtros/página com a URL (query params).
  - Internacionalização (i18n), autenticação, deploy e CI.
  - Troca do framework de testes (Jest já configurado) ou adoção de biblioteca de UI.

## Anexos (layouts de referência)

O layout das duas views deve seguir estes anexos. Toda tarefa de UI cita o anexo que lhe diz respeito.

### Anexo 1 — Dashboard
![Anexo 1 — Dashboard](anexos/anexo-1-dashboard.png)

- **Cabeçalho:** barra escura no topo, largura total, com o texto **"Frontend Angular Test"** em branco.
- **Menu lateral** à esquerda, fundo cinza-claro, ocupando a altura da tela: links em texto simples **"Dashboard"** e **"List"**, um embaixo do outro; o link ativo fica em azul e o inativo em cinza.
- **Conteúdo:** sem título visível; grade 2x2 de cards brancos com sombra leve; cada card tem título em negrito:
  1. **"List years with multiple winners"**: tabela **Year | Win Count** (1986/2, 1990/2, 2015/2).
  2. **"Top 3 studios with winners"**: tabela **Name | Win Count** (Columbia Pictures 6, Paramount Pictures 6, Warner Bros. 5).
  3. **"Producers with longest and shortest interval between wins"**: subtítulo **"Maximum"** + tabela **Producer | Interval | Previous Year | Following Year** (Matthew Vaughn, 13, 2002, 2015); subtítulo **"Minimum"** + mesma tabela (Joel Silver, 1, 1990, 1991).
  4. **"List movie winners by year"**: campo numérico de largura total com placeholder **"Search by year"** e, à direita, botão azul quadrado com ícone de lupa; abaixo, tabela **Id | Year | Title**, que aparece só com o cabeçalho até a busca.
- **Tabelas:** cabeçalho com fundo cinza-claro e texto em negrito, bordas finas cinza, fonte pequena.

### Anexo 2 — Lista de filmes
![Anexo 2 — Lista de filmes](anexos/anexo-2-lista-filmes.png)

- Mesmo cabeçalho e menu lateral, agora com **"List"** ativo em azul.
- Título **"List movies"** em negrito, acima de um card branco com a tabela.
- Tabela com colunas **ID | Year | Title | Winner?**, com cabeçalhos centralizados. **Os filtros ficam dentro do cabeçalho da tabela:** abaixo de "Year", um input com placeholder **"Filter by year"**; abaixo de "Winner?", um select cujo valor padrão é **"Yes/No"** (opções: Yes/No = todos, Yes, No). ID e Title ocupam a altura das duas linhas do cabeçalho.
- **15 linhas por página**, zebradas; a coluna Winner? mostra **"Yes"/"No"**.
- **Paginação** no rodapé da tabela (faixa cinza-clara), centralizada: primeira (⏮), anterior (◀), números em janela de 5 (1 2 3 4 5, página atual com fundo azul e texto branco), próxima (▶) e última (⏭).

## Requisitos
- **Funcionais (MVP):**
  - Menu com links para Dashboard e Lista, indicando a view ativa.
  - Dashboard com os 4 painéis descritos acima, cada um carregando seus dados de forma independente.
  - Busca de vencedores por ano com validação do campo (ano inteiro com 4 dígitos).
  - Lista de filmes com colunas ID, Year, Title e Winner?; paginação; filtro por ano e filtro por vencedor (Yes/No, Yes, No) no cabeçalho da tabela (Anexo 2).
  - Ao alterar qualquer filtro, a lista volta para a primeira página.
- **Funcionais (futuro):**
  - Persistir filtros e página na URL; tela de detalhe do filme (`/api/movies/{id}`).
- **Não funcionais:**
  - Acessibilidade WCAG AA e AXE (tabelas com `<caption>`/`<th scope>`, `aria-current` no menu e na paginação, foco visível, contraste) — exigência do `CLAUDE.md`.
  - Layout responsivo (desktop e mobile).
  - Bundle dentro dos budgets do `angular.json` (initial < 500 kB warning; estilo por componente < 4 kB warning).
  - Cobertura de testes mínima de 80% (statements/branches/functions/lines) em `src/app/**`.
  - Falha de um painel não derruba os outros.

## Arquitetura proposta
- **Stack (já existente, mantida):**
  - Angular 22.3 standalone, zoneless, OnPush por padrão — base do projeto.
  - SCSS próprio, sem biblioteca de UI — escopo visual pequeno (tabelas, cards, menu, paginação), evita dependência e peso de bundle.
  - `HttpClient` (`provideHttpClient(withFetch())`) + `rxResource` (`@angular/core/rxjs-interop`) para expor dados como signals — padrão de signals do `CLAUDE.md`, mantendo a camada de API em Observables, fáceis de testar com `HttpTestingController`.
  - Signal Forms (`@angular/forms/signals`, diretiva `FormField`/`[formField]`) para os campos de busca e filtros — preferência do `CLAUDE.md`; fallback para Reactive Forms se surgir bloqueio (registrar nas notas).
  - Jest 30 + jest-preset-angular 17 (zoneless) — já configurado.
- **Visão geral:**

  ```mermaid
  flowchart LR
    App[App - shell] --> Menu[layout/menu]
    App --> Router((router-outlet))
    Router -->|/dashboard lazy| Dash[DashboardComponent]
    Router -->|/lista lazy| Lista[ListaFilmesComponent]
    Dash --> P1[AnosMultiplosVencedores]
    Dash --> P2[TopEstudios]
    Dash --> P3[IntervaloProdutores]
    Dash --> P4[VencedoresPorAno]
    Lista --> LS[ListaFilmesService]
    Lista --> Filtros[FiltroAno + FiltroVencedor]
    Lista --> Pag[shared/PaginacaoComponent]
    P1 & P2 & P3 & P4 & LS --> Api[api/FilmesApi]
    Api -->|HttpClient| Ext[(challenge.outsera.tech)]
  ```

  - `FilmesApi` é o único ponto que conhece URLs e formato da API (Adapter entre a API externa e o app).
  - Cada painel/view tem um serviço próprio, provido no nível do componente (`providers: [...]`), que chama `FilmesApi`, aplica transformações puras (ex.: top 3 estúdios) e expõe um `rxResource`.
  - Componentes de apresentação compartilhados (`PainelComponent`, `EstadoRequisicaoComponent`, `PaginacaoComponent`) ficam em `shared/`.
- **Estrutura de pastas (alvo):**
  ```
  src/app/
  ├── api/                                   # acesso HTTP compartilhado entre features
  │   ├── api-base-url.token.ts              # InjectionToken API_BASE_URL (default https://challenge.outsera.tech/api)
  │   └── filmes.api.ts (+ .spec.ts)         # FilmesApi: todos os GET usados
  ├── model/                                 # modelos usados por mais de uma feature
  │   ├── filme.ts                           # Filme (MovieResponse)
  │   ├── pagina.ts                          # Pagina<T> (PageMovieResponse)
  │   ├── erro-api.ts                        # ErroApi (ApiErrorResponse)
  │   └── ...                                # demais respostas (ver T3)
  ├── layout/
  │   └── menu/menu.component.ts (+ spec)    # navegação Dashboard / Lista
  ├── shared/components/
  │   ├── painel/                            # card com título + conteúdo projetado
  │   ├── estado-requisicao/                 # carregando / erro / vazio
  │   └── paginacao/                         # controles de paginação
  ├── features/
  │   ├── dashboard/
  │   │   ├── dashboard.component.ts         # grade 2x2 com os painéis
  │   │   ├── dashboard.routes.ts
  │   │   └── paineis/
  │   │       ├── anos-multiplos-vencedores/ # component + service + specs
  │   │       ├── top-estudios/
  │   │       ├── intervalo-produtores/
  │   │       └── vencedores-por-ano/
  │   └── lista-filmes/
  │       ├── lista-filmes.component.ts
  │       ├── lista-filmes.service.ts
  │       ├── lista-filmes.routes.ts
  │       ├── filtro-vencedor.enum.ts
  │       └── filtros-filmes/                # filtro-ano + filtro-vencedor (no thead da tabela)
  ├── app.ts / app.html / app.scss           # shell: cabeçalho + menu + router-outlet
  ├── app.config.ts
  └── app.routes.ts
  ```
- **Convenções:**
  - Seguir as skills `conventions-front-end`, `solid` e `design-patterns`: nomes de negócio em português; classes com sufixo (`DashboardComponent`, `ListaFilmesService`); arquivos `*.component.ts`, `*.service.ts`, `*.api.ts`, `*.enum.ts`, `*.const.ts`; ordenação de membros da classe conforme a skill.
  - Componentes: `input()`/`output()`, `computed()`, controle de fluxo nativo (`@if`, `@for`), sem `standalone: true` e sem `changeDetection` explícito, sem `CommonModule`/`ngClass`/`ngStyle`; `inject()` no lugar de injeção por construtor.
  - Testes: descrições em português, `describe(\`${Classe.name}\`)`; HTTP testado com `provideHttpClient()` + `provideHttpClientTesting()` + `HttpTestingController`; componentes usam `await fixture.whenStable()` (zoneless).
  - Commits: Conventional Commits (`feat:`, `test:`, `docs:`, `chore:`), um commit por tarefa, feito apenas quando o humano pedir.
- **Modelo de dados (front):**
  - `Filme { id, year, title, studios: string[], producers: string[], winner }` — mantém os nomes de campo da API para evitar mapeamento desnecessário.
  - `Pagina<T> { content: T[], totalElements, totalPages, size, number, numberOfElements, first, last, empty }`.
  - `AnoComVencedores { year, winnerCount }` / `RespostaAnosMultiplosVencedores { years }`.
  - `EstudioComVitorias { name, winCount }` / `RespostaEstudiosVitorias { studios }`.
  - `ProdutorComIntervalo { producer, interval, previousWin, followingWin }` / `RespostaIntervaloProdutores { min, max }`.
  - `ErroApi { status, timestamp, message }`.
  - `FiltroFilmes { page, size, year?, winner? }` (modelagem interna, `interface`).

## Premissas e decisões
- **Layout:** segue os Anexos 1 e 2 (seção "Anexos"). Em telas menores que 768 px, o menu lateral passa a ficar horizontal acima do conteúdo, e a grade do dashboard passa a ter 1 coluna abaixo de 992 px. Os anexos não mostram essa adaptação; ela é uma decisão do plano.
- **Textos da interface em inglês**, exatamente como nos anexos ("Frontend Angular Test", "Dashboard", "List", "List years with multiple winners", "Top 3 studios with winners", "Producers with longest and shortest interval between wins", "Maximum", "Minimum", "List movie winners by year", "Search by year", "List movies", "Filter by year", "Winner?", "Yes/No", "Yes", "No"). Os nomes no código seguem a convenção (português).
- **Acessibilidade sem mudar o visual:** os anexos não mostram rótulos visíveis nos campos nem título na página do dashboard. Por isso: `<h1>Dashboard</h1>` visualmente oculto (classe `.sr-only`); campos com `<label>` oculto (`.sr-only`) ou `aria-label`; botão de lupa com `aria-label="Search"`.
- **Sem biblioteca de UI:** SCSS próprio com variáveis CSS globais em `src/styles.scss`.
- **Modelos de resposta da API como `class`** com campos declarados (`campo!: tipo`), conforme a skill `conventions-front-end` ("APIs: use class"); modelagens internas como `interface`.
- **URL base** via `InjectionToken` `API_BASE_URL` com valor padrão `https://challenge.outsera.tech/api` (sem arquivos de environment, que o projeto não tem).
- **Paginação no servidor**, com `page` começando em 0 na API e exibida a partir de 1 na UI. **Tamanho de página: 15.**
- **Filtro por ano** na lista aplica com debounce de 400 ms e só quando o valor está vazio ou é um ano válido de 4 dígitos; **filtro por vencedor** é um `<select>` com Todos (sem parâmetro), Sim (`winner=true`) e Não (`winner=false`). Alterar qualquer filtro volta para a página 0.
- **Busca de vencedores por ano** (painel 4) só dispara ao clicar no botão de busca ou pressionar Enter, com ano válido (inteiro de 1900 a 2100). Resultado vazio mostra "No winners found for <ano>".
- **Top 3 estúdios:** ordenação decrescente por `winCount` e `slice(0, 3)` no cliente, mesmo que a API já devolva ordenado; empate mantém a ordem da API.
- **Produtores:** a API pode retornar mais de um produtor em `min` e em `max`; todos são exibidos.
- `rxResource` e Signal Forms estão disponíveis na versão instalada (`@angular/core` 22.3.2), conferido em `node_modules`.
- O `App` existente (`src/app/app.ts`, sem sufixo `Component`) é mantido com esse nome por ser o bootstrap gerado pelo CLI; componentes novos seguem a convenção com sufixo.
- Cada execução de tarefa gera um log em `logs/` conforme o `CLAUDE.md` (fora do escopo do conteúdo das tarefas, mas obrigatório no protocolo).

## Riscos e pontos de atenção
- **Filtros dentro do `<thead>` (Anexo 2):** inputs no cabeçalho da tabela exigem cuidado de acessibilidade (rótulos próprios, sem confundir com os `<th>` de coluna). Usar duas linhas no `<thead>` (títulos + filtros) ou `rowspan` em ID/Title, e conferir a estrutura no AXE na T12.
- **CORS da API pública:** se o navegador bloquear chamadas a `challenge.outsera.tech` a partir de `localhost:4200`, será preciso um `proxy.conf.json` no `ng serve` e trocar o `API_BASE_URL` para `/api`. A T3 inclui essa verificação; se o bloqueio ocorrer, registrar nas notas e abrir ajuste antes da T5.
- **Disponibilidade da API externa:** instabilidade afeta só a execução manual; os testes unitários usam `HttpTestingController` e não dependem da rede.
- **APIs novas do Angular 22** (Signal Forms, `rxResource`): nomes de opções podem diferir da documentação antiga (ex.: `params`/`stream` no `rxResource`; diretiva `[formField]`). O executor deve conferir os tipos em `node_modules` e, se travar, usar Reactive Forms e registrar o desvio.
- **Budget de estilo por componente (4 kB warning / 8 kB erro):** manter estilos de tabela, botões e cards em `src/styles.scss` e não repetir em cada componente.
- **Testes zoneless com resources:** é preciso aguardar `fixture.whenStable()` após `httpTesting.expectOne(...).flush(...)`; testes sem isso ficam instáveis.

## Quadro de status

| #   | Tarefa                                               | Responsável      | Status       |
|-----|------------------------------------------------------|------------------|--------------|
| T1  | Limpar o shell e configurar providers e rotas lazy   | angular-frontend | 🟢 Concluído |
| T2  | Layout base e menu de navegação                      | angular-frontend | 🟢 Concluído |
| T3  | Modelos e camada de API (`FilmesApi`)                | angular-frontend | 🟢 Concluído |
| T4  | Componentes compartilhados: painel e estado de requisição | angular-frontend | 🟢 Concluído |
| T5  | Dashboard: grade e painel "anos com múltiplos vencedores" | angular-frontend | 🟢 Concluído |
| T6  | Dashboard: painel "top 3 estúdios"                   | angular-frontend | 🟢 Concluído |
| T7  | Dashboard: painel "intervalo entre vitórias de produtores" | angular-frontend | 🟢 Concluído |
| T8  | Dashboard: painel "vencedores por ano" com busca     | angular-frontend | 🟢 Concluído |
| T9  | Componente compartilhado de paginação                | angular-frontend | 🟢 Concluído |
| T10 | Lista de filmes: tabela paginada                     | angular-frontend | 🟢 Concluído |
| T11 | Lista de filmes: filtros por ano e por vencedor      | angular-frontend | 🟢 Concluído |
| T12 | Acabamento: responsividade, acessibilidade e cobertura | angular-frontend | 🟢 Concluído |
| T13 | README com instruções do projeto                     | angular-frontend | 🟢 Concluído |
| T14 | Conferência final contra os Anexos 1 e 2 e os requisitos | humano       | 🟢 Concluído |

Legenda: 🔴 Pendente · 🟡 Em desenvolvimento · 🟢 Concluído

---

## Tarefas

### T1 — Limpar o shell e configurar providers e rotas lazy
- **Status:** 🟢 Concluído
- **Responsável:** angular-frontend
- **Depende de:** —
- **Contexto:** O projeto ainda tem o template de boas-vindas do Angular CLI e rotas vazias. Esta tarefa deixa a base pronta: HTTP disponível, rotas lazy para as duas views (com páginas provisórias) e teste do `App` ajustado.
- **Arquivos envolvidos:** `src/app/app.ts`, `src/app/app.html`, `src/app/app.scss`, `src/app/app.spec.ts`, `src/app/app.config.ts`, `src/app/app.routes.ts`, `src/index.html`, `src/styles.scss`, `src/app/features/dashboard/dashboard.component.ts`, `src/app/features/dashboard/dashboard.routes.ts`, `src/app/features/lista-filmes/lista-filmes.component.ts`, `src/app/features/lista-filmes/lista-filmes.routes.ts`, specs correspondentes.
- **O que fazer:**
  1. Substituir todo o conteúdo de `app.html` por um shell mínimo com `<router-outlet />` (o menu entra na T2). Remover a signal `title` de `app.ts` se ficar sem uso.
  2. Em `app.config.ts`, adicionar `provideHttpClient(withFetch())`.
  3. Criar `DashboardComponent` e `ListaFilmesComponent` provisórios (só um `<h1>` com "Dashboard" e "List movies").
  4. Criar `dashboard.routes.ts` e `lista-filmes.routes.ts` exportando as rotas de cada feature, e em `app.routes.ts` configurar: `''` → redirect para `dashboard`; `dashboard` → `loadChildren` de `dashboard.routes`; `lista` → `loadChildren` de `lista-filmes.routes`; `**` → redirect para `dashboard`. Definir `title` em cada rota ("Dashboard | Golden Raspberry Awards", "List | Golden Raspberry Awards").
  5. Em `src/index.html`: `lang="pt-BR"` e `<title>Golden Raspberry Awards</title>`.
  6. Em `src/styles.scss`: reset básico (`box-sizing`, margens do `body`, fonte sans-serif do sistema), classe utilitária `.sr-only` e variáveis CSS com a paleta dos Anexos 1 e 2: cabeçalho escuro (ex.: `#343a40`), menu cinza-claro, fundo do conteúdo branco ou quase branco, azul de destaque (link ativo, botão de busca, página atual; ex.: `#007bff` ou um tom mais escuro se o contraste AA exigir), cinza-claro do cabeçalho das tabelas e bordas finas.
  7. Reescrever `app.spec.ts` (descrições em português) e criar specs dos dois componentes provisórios e das rotas: o `App` é criado; navegar para `''` leva a `/dashboard`; `/lista` renderiza `ListaFilmesComponent`; rota desconhecida leva a `/dashboard` (usar `RouterTestingHarness` ou `provideRouter(routes)` + `Router.navigateByUrl`).
- **Critérios de aceite:**
  - [x] Nenhum resquício do template de boas-vindas do CLI.
  - [x] `HttpClient` disponível via `provideHttpClient(withFetch())`.
  - [x] As duas features são carregadas de forma lazy (chunks separados no build).
  - [x] `npm test` passa, sem testes do template antigo.
  - [x] `npm run build` conclui sem erros.
- **Como validar:** `npm test`; `npm run build` (conferir no log os lazy chunks de `dashboard` e `lista-filmes`); `npm start`, abrir `http://localhost:4200/` (redireciona para `/dashboard`), abrir `/lista` e `/qualquer-coisa` (redireciona para `/dashboard`).
- **Notas de execução:**
  - Executado em 2026-12-06 (log 005).
  - `app.html` agora tem só `<router-outlet />`; a signal `title` foi removida de `app.ts`; `app.scss` ficou com `:host { display: block; min-height: 100dvh; }`.
  - Rotas das features exportadas como constantes `DASHBOARD_ROUTES` e `LISTA_FILMES_ROUTES` (UPPER_SNAKE_CASE, conforme a convenção). O `title` de cada página fica na rota da feature, ao lado do componente.
  - Componentes provisórios com template inline (`<h1>Dashboard</h1>` e `<h1>List movies</h1>`).
  - Paleta em `src/styles.scss` com variáveis `--cor-*`. O azul de destaque é `#0062cc` e o cinza do texto do menu é `#555d64`, porque `#007bff` (3,98:1) e `#6c757d` não atingem AA. Contrastes conferidos: `#0062cc`/branco 5,80:1; `#0062cc`/menu 5,22:1; menu 6,02:1; cabeçalho 11,51:1. Também foram incluídos `:focus-visible` global e `.sr-only`.
  - Testes: `app.spec.ts` reescrito; criados `app.routes.spec.ts` (`RouterTestingHarness`: redirect de `''` e de `**`, `/lista`, títulos), `app.config.spec.ts` (`HttpClient` injetável e rotas registradas) e specs dos dois componentes. São 5 suítes e 12 testes passando, com 100% de cobertura em `src/app/**`.
  - Build: chunks lazy `dashboard-routes` (384 B) e `lista-filmes-routes` (387 B); inicial com 214,81 kB, dentro do budget.
  - Fora do escopo: o projeto não tem `ng lint` configurado (sem ESLint). O aviso `TS151001` do ts-jest (`esModuleInterop`) já existia e não afeta os testes. A validação manual com `npm start` fica para o humano.

### T2 — Layout base e menu de navegação
- **Status:** 🟢 Concluído
- **Responsável:** angular-frontend
- **Depende de:** T1
- **Contexto:** A demanda exige um menu com links para as duas views. Pelos **Anexos 1 e 2**, o layout tem cabeçalho escuro de largura total com "Frontend Angular Test", menu lateral cinza-claro à esquerda com os links "Dashboard" e "List" (o ativo em azul) e o conteúdo à direita. Em telas menores que 768 px, o menu fica acima do conteúdo (decisão do plano).
- **Arquivos envolvidos:** `src/app/layout/menu/menu.component.ts` (+ `.html`/`.scss` se necessário), `src/app/layout/menu/menu.component.spec.ts`, `src/app/app.ts`, `src/app/app.html`, `src/app/app.scss`, `src/app/app.spec.ts`, `src/styles.scss`.
- **O que fazer:**
  1. Criar `MenuComponent` (`app-menu`) com `<nav aria-label="Main menu">` e uma lista de links: "Dashboard" (`/dashboard`) e "List" (`/lista`), usando `RouterLink` e `RouterLinkActive` (classe `ativo` + `ariaCurrentWhenActive="page"`). Os itens vêm de uma constante `ITENS_MENU` (`menu.const.ts`) com `rotulo` e `rota`.
  2. Montar o shell em `app.html`: `<header>` escuro com o texto **"Frontend Angular Test"** (branco, alinhado à esquerda), `<app-menu>` e `<main id="conteudo">` com `<router-outlet />`. Incluir link "Skip to content" visível só no foco.
  3. Estilizar com CSS Grid conforme os Anexos 1 e 2: cabeçalho em toda a largura; menu lateral fixo (~180–200 px) com fundo cinza-claro, que ocupa toda a altura restante da tela; links em texto simples, sem marcadores, um por linha, o inativo em cinza e o ativo em azul; conteúdo fluido com espaçamento interno. Abaixo de 768 px, o menu fica horizontal acima do conteúdo.
  4. Testes: `MenuComponent` renderiza os 2 links com os textos "Dashboard" e "List" e `href` corretos; o link da rota ativa recebe `aria-current="page"` e a classe `ativo`; o `App` renderiza `header` com o texto "Frontend Angular Test", `app-menu` e `main`.
- **Critérios de aceite:**
  - [ ] Cabeçalho e menu visualmente equivalentes aos Anexos 1 e 2 (cabeçalho escuro "Frontend Angular Test", menu lateral cinza-claro). _Implementado; falta a conferência visual humana._
  - [x] Menu visível em todas as views, com links funcionais para Dashboard e Lista.
  - [x] Link ativo em azul e com `aria-current="page"`.
  - [x] Foco visível em todos os links; navegação por teclado funciona.
  - [x] Layout se adapta em largura < 768 px.
  - [x] `npm test` passa com os novos testes.
- **Como validar:** `npm test`; `npm start`, comparar cabeçalho e menu com os Anexos 1 e 2, clicar nos dois itens do menu e conferir o destaque azul; navegar com Tab; reduzir a janela para < 768 px.
- **Notas de execução:**
  - Executado em 2026-12-06 (log 006).
  - `MenuComponent` (`src/app/layout/menu/`) com template inline, `<nav aria-label="Main menu">`, `RouterLink` + `RouterLinkActive` (classe `ativo`, `ariaCurrentWhenActive="page"`). Itens em `ITENS_MENU` (`menu.const.ts`), tipados pela interface `ItemMenu` (`item-menu.ts`, modelagem interna local ao menu).
  - Shell em `app.html`: link "Skip to content", `<header>` com "Frontend Angular Test", `<app-menu>` e `<main id="conteudo" tabindex="-1">` com o `<router-outlet />`. Layout com CSS Grid no `:host` do `App`: menu de 190 px em toda a altura restante; abaixo de 768 px, uma coluna só e menu horizontal acima do conteúdo.
  - **"Skip to content":** com `<base href="/">`, um `href="#conteudo"` puro vira `/#conteudo` e tira o usuário da rota atual. Por isso o clique chama `pularParaConteudo()`, que cancela a navegação e move o foco para o `<main>`. O `href` foi mantido por semântica.
  - **Desvios visuais leves (acessibilidade):** o link ativo tem `font-weight: 600` além da cor azul, para que o estado ativo não dependa só da cor (WCAG 1.4.1). Os links têm altura mínima de 24 px (WCAG 2.5.8).
  - Testes: `menu.component.spec.ts` (6 testes: nav com rótulo, textos e `href`, destaque e `aria-current` em `/dashboard` e em `/lista`, navegação no clique). `app.spec.ts` (5 testes: header, menu, main com outlet, skip link movendo o foco). No total, 6 suítes e 21 testes passando, com 100% de cobertura em `src/app/**`.
  - Build sem erros: inicial com 249,73 kB, dentro do budget, e lazy chunks mantidos.
  - Não foi possível comparar visualmente com os anexos: não há navegador headless no ambiente. A conferência fica para a validação humana.
  - **Ajuste BEM (log 008):** os seletores foram migrados para BEM, conforme a nova regra do agente `angular-frontend` (log 007). Menu: bloco `menu` com `menu__lista`, `menu__item`, `menu__link` e o modificador `menu__link--ativo` (substitui a classe `ativo` citada no passo 1, aplicada via `routerLinkActive`). Shell: bloco `layout` aplicado no host do `App` (`host: { class: 'layout' }`), com `layout__link-pular`, `layout__cabecalho`, `layout__titulo`, `layout__menu` (mix no `<app-menu>`) e `layout__conteudo`. O grid continua no `:host`. São 22 testes passando, e o build segue sem erros (inicial com 249,90 kB).
  - **Breakpoint centralizado (log 010):** o `767.98px` saiu dos componentes e foi para `src/styles/_breakpoints.scss` (`$mobile-max` + mixin `mobile`), com `stylePreprocessorOptions.includePaths: ["src/styles"]` no `angular.json`. Componentes usam `@use 'breakpoints' as bp;` e `@include bp.mobile { ... }`.

### T3 — Modelos e camada de API (`FilmesApi`)
- **Status:** 🟢 Concluído
- **Responsável:** angular-frontend
- **Depende de:** T1
- **Contexto:** Todas as telas consomem `https://challenge.outsera.tech/api/movies`. Centralizar o acesso num serviço (`FilmesApi`) isola o formato da API do resto do app (padrão Adapter) e facilita os testes. Como é usado por dashboard e lista, fica em `src/app/api/` (regra de serviço global da skill de convenções).
  Endpoints (todos GET, JSON):
  - `/movies?page={int}&size={int}&winner={bool?}&year={int?}` → `Pagina<Filme>` (`page` começa em 0; `page` e `size` obrigatórios).
  - `/movies/yearsWithMultipleWinners` → `{ years: [{ year, winnerCount }] }`.
  - `/movies/studiosWithWinCount` → `{ studios: [{ name, winCount }] }`.
  - `/movies/maxMinWinIntervalForProducers` → `{ min: ProdutorComIntervalo[], max: ProdutorComIntervalo[] }`.
  - `/movies/winnersByYear?year={int}` → `Filme[]`.
  - Erros 400/404/500 → `{ status, timestamp, message }`.
- **Arquivos envolvidos:** `src/app/api/api-base-url.token.ts`, `src/app/api/filmes.api.ts`, `src/app/api/filmes.api.spec.ts`, `src/app/model/filme.ts`, `src/app/model/pagina.ts`, `src/app/model/erro-api.ts`, `src/app/model/ano-com-vencedores.ts`, `src/app/model/estudio-com-vitorias.ts`, `src/app/model/produtor-com-intervalo.ts`, `src/app/model/filtro-filmes.ts`.
- **O que fazer:**
  1. Criar `API_BASE_URL = new InjectionToken<string>('API_BASE_URL', { providedIn: 'root', factory: () => 'https://challenge.outsera.tech/api' })`.
  2. Criar os modelos listados na seção "Modelo de dados" (classes para respostas da API, `interface FiltroFilmes { page: number; size: number; year?: number; winner?: boolean }`).
  3. Criar `FilmesApi` (singleton, `@Service()` ou `@Injectable({ providedIn: 'root' })`) com `inject(HttpClient)` e `inject(API_BASE_URL)` e os métodos:
     - `listarFilmes(filtro: FiltroFilmes): Observable<Pagina<Filme>>` — monta `HttpParams` com `page` e `size` e inclui `year`/`winner` só quando definidos.
     - `listarAnosComMultiplosVencedores(): Observable<AnoComVencedores[]>` — devolve `resposta.years`.
     - `listarEstudiosComVitorias(): Observable<EstudioComVitorias[]>` — devolve `resposta.studios`.
     - `buscarIntervaloPremiosProdutores(): Observable<RespostaIntervaloProdutores>` — devolve `{ min, max }`.
     - `listarVencedoresPorAno(ano: number): Observable<Filme[]>`.
  4. Testes com `provideHttpClient()`, `provideHttpClientTesting()` e `HttpTestingController`, um por método: URL e parâmetros corretos (incluindo a ausência de `year`/`winner` quando não informados e `winner=false` quando `false`), desembrulho de `years`/`studios`, propagação de erro HTTP (`HttpErrorResponse` com corpo `ErroApi`). Um teste sobrescrevendo `API_BASE_URL` para confirmar que a URL base vem do token.
  5. **Checagem de CORS:** com `npm start`, chamar temporariamente um método da API (ex.: pelo console, ou um `console.log` provisório removido antes de concluir) e conferir no DevTools se a resposta chega. Registrar o resultado nas notas. Se houver bloqueio, **parar** e registrar; o humano decide pelo proxy (`proxy.conf.json` + `API_BASE_URL = '/api'`).
- **Critérios de aceite:**
  - [x] Nenhuma URL da API fora de `filmes.api.ts`/`api-base-url.token.ts`. _Após o log 013: fora de `filmes.api.ts`/`src/environments/`._
  - [x] Todos os métodos tipados, sem `any`.
  - [x] Testes cobrem todos os métodos, parâmetros opcionais e erro HTTP.
  - [x] Resultado da checagem de CORS registrado nas notas.
  - [x] `npm test` passa.
- **Como validar:** `npm test -- src/app/api`; ler as notas para o resultado do CORS.
- **Notas de execução:**
  - Executado em 2026-12-06 (log 012).
  - `FilmesApi` usa o decorador `@Service()` (disponível em `@angular/core` 22.3, preferência do `CLAUDE.md`), com `inject(HttpClient)` e `inject(API_BASE_URL)`. A URL `.../movies` é montada uma vez a partir do token.
  - Modelos de resposta em `src/app/model/` como `class`, um por arquivo:
    - `Filme`, `Pagina<T>`, `ErroApi`;
    - `AnoComVencedores` + `RespostaAnosMultiplosVencedores`;
    - `EstudioComVitorias` + `RespostaEstudiosVitorias`;
    - `ProdutorComIntervalo` + `RespostaIntervaloProdutores`.
    `FiltroFilmes` é `interface` (modelagem interna).
  - `buscarIntervaloPremiosProdutores()` devolve só `{ min, max }`, descartando campos extras.
  - **CORS: sem bloqueio.** Chamada com `Origin: http://localhost:4200` (GET e preflight OPTIONS) retorna `access-control-allow-origin: *` e `access-control-allow-methods: GET`. Não é preciso proxy. A checagem foi por `curl`, que reproduz os cabeçalhos que o navegador envia: não há navegador no ambiente para abrir o DevTools.
  - Respostas reais conferidas por `curl` em todos os endpoints, batendo com os modelos. Exemplo: `yearsWithMultipleWinners` → 1986, 1990 e 2015.
  - **Divergência para decisão humana:** o erro real da API não segue o `ApiErrorResponse` documentado (`{ status, timestamp, message }`). Exemplo: `winnersByYear?year=abc` devolve 400 no formato ProblemDetail (`{ detail, instance, status, title }`). `ErroApi` foi criado conforme o plano. Se a T4 for exibir a mensagem da API, convém ajustar o modelo (ex.: `message` ou `detail`). Como o app valida o ano antes de chamar a API, o impacto é baixo.
  - Testes (`filmes.api.spec.ts`, 10 testes):
    - URL e parâmetros de cada método, incluindo a ausência de `year`/`winner`, `winner=false` e a ordem completa da query;
    - desembrulho de `years`/`studios`;
    - `{ min, max }` sem campos extras;
    - erro 400 propagado como `HttpErrorResponse` com corpo `ErroApi`;
    - URL base vinda do token (`/api`).
    No total, 7 suítes e 32 testes passando. `tsc --noEmit` do app e dos specs sem erros. Build sem erros.
  - **Fora do escopo (não alterado):**
    - os arquivos de `src/app/model/` aparecem com 0% de cobertura, por serem classes usadas só como tipo (a cobertura total é 88%). Sugestão para a T12: excluir `src/app/model/**` do `collectCoverageFrom`;
    - `npm run format:check` acusa `dashboard.component.ts` e `lista-filmes.component.ts` (da T1), porque o `htmlWhitespaceSensitivity: "ignore"` (log 011) expande templates inline. Basta rodar `npm run format`.
  - **Ajuste pós-execução (log 013), a pedido do humano:** o `InjectionToken` `API_BASE_URL` (`api-base-url.token.ts`) foi **substituído por variáveis de ambiente**. Agora existem `src/environments/environment.ts` (produção, padrão do `ng build`) e `environment.development.ts` (`ng serve`/development, via `fileReplacements` no `angular.json`), ambos com `apiBaseUrl: 'https://challenge.outsera.tech/api'` e o flag `production`. A `FilmesApi` usa `environment.apiBaseUrl`. O teste de sobrescrita do token saiu: todos os testes montam a URL a partir do `environment`, e são 31 passando. Isso substitui a premissa "URL base via `InjectionToken`" e o caminho de proxy do risco de CORS: um proxy passaria a ser `apiBaseUrl: '/api'` no environment de desenvolvimento.

### T4 — Componentes compartilhados: painel e estado de requisição
- **Status:** 🟢 Concluído
- **Responsável:** angular-frontend
- **Depende de:** T1
- **Contexto:** Os 4 painéis do dashboard e a lista repetem a mesma moldura (card com título) e os mesmos estados (carregando, erro, vazio). Componentes de apresentação reutilizáveis evitam duplicação e mantêm os estilos dentro do budget. O visual dos cards e das tabelas segue os **Anexos 1 e 2**: card branco com sombra leve e título em negrito; tabela com cabeçalho cinza-claro em negrito, bordas finas cinza, fonte pequena e linhas zebradas (zebra visível no Anexo 2).
- **Arquivos envolvidos:** `src/app/shared/components/painel/painel.component.ts` (+ spec), `src/app/shared/components/estado-requisicao/estado-requisicao.component.ts` (+ spec), `src/styles.scss`.
- **O que fazer:**
  1. `PainelComponent` (`app-painel`): `titulo = input.required<string>()`; renderiza `<section>` com `aria-labelledby` apontando para um `<h2>` com o título (id único gerado por contador estático ou `inject(...)`), e `<ng-content />` no corpo.
  2. `EstadoRequisicaoComponent` (`app-estado-requisicao`): inputs `carregando = input(false)`, `erro = input<unknown>(undefined)`, `vazio = input(false)`, `mensagemVazio = input('No data found')`. Exibe:
     - carregando → "Loading..." com `role="status"`;
     - erro → mensagem com `role="alert"`: se o erro for `HttpErrorResponse` com corpo `{ message }`, usa essa mensagem; senão "Could not load data. Please try again.". A extração fica num `computed()`.
     - vazio (sem carregamento e sem erro) → `mensagemVazio`.
     - nenhum dos casos → não renderiza nada.
  3. Em `src/styles.scss`, criar os estilos globais conforme os anexos e reutilizados por todos os componentes: tabela (`.tabela`: largura total, bordas finas cinza, `<th>` com fundo cinza-claro e negrito, linhas zebradas, fonte pequena), botão primário (`.botao`, azul; variante quadrada `.botao--icone` para a lupa do Anexo 1), campos (`.campo`, borda fina e largura total) e card (`.painel`: fundo branco, sombra leve, padding, título `h2` em negrito de tamanho moderado).
  4. Testes: título renderizado e conteúdo projetado (com host de teste); cada estado do `EstadoRequisicaoComponent`, incluindo a mensagem vinda de `ErroApi` e a mensagem genérica; prioridade carregando > erro > vazio.
- **Critérios de aceite:**
  - [x] Componentes com `input()`, sem lógica de negócio.
  - [x] Estados acessíveis (`role="status"` e `role="alert"`).
  - [ ] Estilos de tabela, botão, campo e card centralizados em `styles.scss` e visualmente equivalentes aos Anexos 1 e 2. _Centralizados; a equivalência visual só pode ser conferida quando forem usados (T5+) e depende do olhar humano._
  - [x] `npm test` passa.
- **Como validar:** `npm test -- src/app/shared`.
- **Notas de execução:**
  - Executado em 2026-12-06 (log 014).
  - `PainelComponent`: template inline com `<section class="painel" aria-labelledby>` + `<h2 class="painel__titulo">` + `<div class="painel__corpo"><ng-content /></div>`. O id do título vem de um contador de módulo (`painel-titulo-N`).
  - `EstadoRequisicaoComponent`:
    - entradas: `carregando`, `erro`, `vazio` e `mensagemVazio`;
    - renderização com `@if / @else if`, que garante a prioridade carregando > erro > vazio;
    - `mensagemErro` é um `computed()` que usa `HttpErrorResponse.error.message` quando o corpo é um `ErroApi` com mensagem não vazia (type guard `isErroApi`). Nos demais casos, usa `MENSAGEM_ERRO_PADRAO` (`estado-requisicao.const.ts`, conforme a convenção de constantes);
    - estilo próprio mínimo (bloco `estado-requisicao` com modificadores) em `.scss` do componente.
  - **Estilos globais em BEM** (`src/styles.scss`), conforme a regra do agente:
    - `.painel` (`__titulo`, `__corpo`);
    - `.tabela` (`__legenda`, `__cabecalho`, `__cabecalho--centralizado`, `__celula`, `__linha`, zebra em `__linha:nth-child(even)`);
    - `.botao` (`--icone`);
    - `.campo`.
    O plano falava em estilizar `<th>`/`<td>`, mas a regra BEM proíbe seletores de tag. Por isso as tabelas das próximas tarefas devem aplicar as classes `tabela__cabecalho`, `tabela__celula` e `tabela__linha`.
  - **Novas variáveis de cor:** `--cor-borda-campo: #868e96` (3,32:1 sobre branco, exigido pelo WCAG 1.4.11 para bordas de controles; o `#dee2e6` tem só 1,30:1) e `--cor-texto-secundario: #555d64` (6,70:1).
  - **Erro ProblemDetail (pendência da T3):** como o `ErroApi` não mudou, um erro real da API (formato `{ detail, title }`) exibe a mensagem genérica. Há um teste cobrindo esse caso.
  - Testes: `painel.component.spec.ts` (5, com host de teste) e `estado-requisicao.component.spec.ts` (11: cada estado, as mensagens do `ErroApi`, a genérica, o vazio padrão e o personalizado, e as prioridades). No total, 47 testes passando, com 100% de cobertura em `src/app/shared`. `tsc --noEmit` sem erros. Build sem erros: `styles.css` com 2,28 kB e inicial com 251,28 kB.

### T5 — Dashboard: grade e painel "anos com múltiplos vencedores"
- **Status:** 🟢 Concluído
- **Responsável:** angular-frontend
- **Depende de:** T2, T3, T4
- **Contexto:** Primeira fatia vertical do dashboard. Define a grade 2x2 dos painéis e o padrão painel = componente + serviço provido no componente + `rxResource`, que será repetido em T6–T8. Referência visual: **Anexo 1**, card do canto superior esquerdo ("List years with multiple winners").
- **Arquivos envolvidos:** `src/app/features/dashboard/dashboard.component.ts` (+ `.html`/`.scss`, spec), `src/app/features/dashboard/paineis/anos-multiplos-vencedores/anos-multiplos-vencedores.component.ts` (+ spec), `src/app/features/dashboard/paineis/anos-multiplos-vencedores/anos-multiplos-vencedores.service.ts` (+ spec).
- **O que fazer:**
  1. `DashboardComponent`: `<h1 class="sr-only">Dashboard</h1>`, oculto porque o Anexo 1 não mostra título, e grade CSS de 2 colunas com espaçamento entre os cards (1 coluna abaixo de 992 px). Nesta tarefa só entra o primeiro painel. Ordem do Anexo 1: (1) anos, no alto à esquerda; (2) estúdios, no alto à direita; (3) produtores, embaixo à esquerda; (4) vencedores por ano, embaixo à direita. Cada card ocupa só a altura do próprio conteúdo (`align-items: start`).
  2. `AnosMultiplosVencedoresService` (provido em `providers` do componente): `inject(FilmesApi)` e expõe `anos = rxResource({ stream: () => api.listarAnosComMultiplosVencedores() })`.
  3. `AnosMultiplosVencedoresComponent` (`app-anos-multiplos-vencedores`): dentro de `<app-painel titulo="List years with multiple winners">`, usa `<app-estado-requisicao>` (carregando/erro/vazio) e uma `<table class="tabela">` com `<caption>` (pode ser visualmente oculta), colunas **Year** e **Win Count** (`<th scope="col">`), uma linha por ano (`@for` com `track ano.year`).
  4. Testes:
     - serviço: chama `FilmesApi.listarAnosComMultiplosVencedores` (mock com `jest.fn()` retornando `of(...)`);
     - componente: com `HttpTestingController` (ou `FilmesApi` mockado), renderiza 3 linhas com os dados de exemplo `[{year:1986,winnerCount:2},{year:1990,winnerCount:2},{year:2015,winnerCount:2}]`; exibe carregando antes da resposta; exibe erro em falha; exibe vazio com lista vazia;
     - dashboard: contém `app-anos-multiplos-vencedores`.
- **Critérios de aceite:**
  - [x] Card com título "List years with multiple winners" e tabela **Year | Win Count**, como no Anexo 1. _Estrutura testada; conferência visual pendente._
  - [x] Estados de carregando, erro e vazio funcionando.
  - [x] Grade 2x2 do Anexo 1 pronta para os 4 painéis e responsiva.
  - [x] `npm test` passa. _58/58 após o ajuste do spec do estado vazio feito pelo usuário._
- **Como validar:** `npm test -- src/app/features/dashboard`; `npm start`, abrir `/dashboard` e conferir a tabela (1986, 1990, 2015 com 2 vitórias cada, conforme API atual).
- **Notas de execução:**
  - Executado em 2026-12-06 (log 015).
  - `DashboardComponent`:
    - template e estilo em arquivos (`.html`/`.scss`, como listado no plano) e bloco BEM `dashboard` no host;
    - `<h1 class="sr-only">Dashboard</h1>`;
    - `.dashboard__grade` com `repeat(2, minmax(0, 1fr))`, `gap` e `align-items: start`; uma coluna abaixo de 992 px.
  - Novo breakpoint `$tablet-max: 991.98px` + mixin `tablet` em `src/styles/_breakpoints.scss`, como previsto no log 010.
  - `AnosMultiplosVencedoresService`: `@Service({ autoProvided: false })`, provido em `providers` do componente, com `anos = rxResource({ stream: () => filmesApi.listarAnosComMultiplosVencedores() })`.
  - `AnosMultiplosVencedoresComponent`:
    - `<app-painel>` + `<table class="tabela">` com `<caption class="sr-only">`, `th scope="col"` e classes `tabela__cabecalho`, `tabela__linha` e `tabela__celula`;
    - `<app-estado-requisicao>` ligado a `isLoading()`, `error()` e `vazio`;
    - `linhas`/`vazio` são `computed()` com `hasValue()`, porque `value()` lança exceção no estado de erro;
    - o cabeçalho da tabela aparece sempre, como no Anexo 1.
  - Conferido em `node_modules`: o resource repassa o `HttpErrorResponse` sem embrulhar (é "error-like"), então a mensagem do `ErroApi` chega ao `EstadoRequisicaoComponent`. Há um teste cobrindo isso.
  - `app.routes.spec.ts` passou a prover `HttpClient` (+ testing), porque `/dashboard` agora renderiza um painel que usa a `FilmesApi`.
  - **Environments (pendência do log 013) verificados:** com a `FilmesApi` em uso, o bundle de desenvolvimento contém `production: false` e o de produção `production: !0`.
  - **Falha preexistente, para decisão humana:** no commit da T4, o padrão de `mensagemVazio` do `EstadoRequisicaoComponent` passou a ser `'Nenhum dado encontrado'`, mas o spec da T4 ainda espera `'No data found'`. O teste "Deve exibir a mensagem de vazio padrão quando vazio" falha com ou sem a T5. A premissa do plano é ter os textos da interface em inglês. Não foi alterado: decidir entre voltar o texto ou atualizar o spec. O teste do painel da T5 verifica só a classe `estado-requisicao--vazio`. **Resolvido pelo usuário** antes do commit da T5: o spec foi ajustado e a suíte passou com 58/58.
  - Testes: serviço (2), componente (7: título e cabeçalho, carregando, 3 linhas, erro genérico, erro com `ErroApi`, vazio) e dashboard (4). Suíte com 58 testes, 57 passando e 1 com a falha preexistente acima; 100% de cobertura em `src/app/features/dashboard`. `tsc` sem erros. Build sem erros: chunk `dashboard-routes` com 5,89 kB e inicial com 264,33 kB.

### T6 — Dashboard: painel "top 3 estúdios"
- **Status:** 🟢 Concluído
- **Responsável:** angular-frontend
- **Depende de:** T5
- **Contexto:** A API `studiosWithWinCount` devolve todos os estúdios; o requisito pede só os três com mais vitórias. A regra (ordenar desc por `winCount` e pegar 3) fica no serviço do painel, como função pura testável. Referência visual: **Anexo 1**, card do canto superior direito ("Top 3 studios with winners": Columbia Pictures 6, Paramount Pictures 6, Warner Bros. 5).
- **Arquivos envolvidos:** `src/app/features/dashboard/paineis/top-estudios/top-estudios.component.ts` (+ spec), `src/app/features/dashboard/paineis/top-estudios/top-estudios.service.ts` (+ spec), `src/app/features/dashboard/dashboard.component.html`, `src/app/features/dashboard/dashboard.component.spec.ts`.
- **O que fazer:**
  1. `TopEstudiosService` (provido no componente): constante `QUANTIDADE_TOP_ESTUDIOS = 3`; método público `selecionarTopEstudios(estudios: EstudioComVitorias[]): EstudioComVitorias[]` (cópia ordenada desc por `winCount`, ordenação estável, `slice(0, 3)`, sem mutar a entrada); `estudios = rxResource({ stream: () => api.listarEstudiosComVitorias().pipe(map(...selecionarTopEstudios)) })`.
  2. `TopEstudiosComponent` (`app-top-estudios`): painel "Top 3 studios with winners", tabela com colunas **Name** e **Win Count**, estados via `app-estado-requisicao`.
  3. Incluir o painel na grade do `DashboardComponent` (posição 2).
  4. Testes: `selecionarTopEstudios` com lista desordenada, com menos de 3 itens, com empate e confirmando que a entrada não é mutada; componente renderiza no máximo 3 linhas na ordem certa; estados de carregando/erro/vazio; dashboard contém `app-top-estudios`.
- **Critérios de aceite:**
  - [x] Card "Top 3 studios with winners" com tabela **Name | Win Count**, como no Anexo 1. _Estrutura testada; conferência visual pendente._
  - [x] No máximo 3 estúdios exibidos, em ordem decrescente de vitórias.
  - [x] Regra de seleção coberta por testes de função pura.
  - [x] `npm test` passa.
- **Como validar:** `npm test -- top-estudios`; `npm start`, conferir o painel no `/dashboard`.
- **Notas de execução:**
  - Executado em 2026-12-06 (log 017).
  - `QUANTIDADE_TOP_ESTUDIOS = 3` em `top-estudios.const.ts`, seguindo a convenção de constantes em arquivo `.const.ts`.
  - `TopEstudiosService`: `@Service({ autoProvided: false })`, provido no componente.
    - `selecionarTopEstudios` ordena uma cópia por `winCount` decrescente e aplica `slice(0, 3)`.
    - O `sort` do JavaScript é estável (ES2019), então empates mantêm a ordem da API.
    - `estudios = rxResource(...)` aplica a seleção com `map`.
  - `TopEstudiosComponent`: mesmo padrão do painel da T5 (`app-painel` + `table.tabela` com `caption.sr-only` + `app-estado-requisicao`), com template em `.html` próprio.
  - Painel incluído na posição 2 da grade do `DashboardComponent`.
  - Testes:
    - serviço (7): lista desordenada, empate, menos de 3, lista vazia, não mutação e carga via API;
    - componente (6): título e cabeçalho, carregando, top 3 em ordem, erro, vazio;
    - dashboard (+1): `app-top-estudios` na segunda posição.
  - Resultados: 72/72 testes passando; 100% de cobertura em `src/app/features/dashboard`; `tsc` sem erros; build sem erros (`dashboard-routes` com 7,36 kB; inicial sem alteração, 264,33 kB).
  - **API atual difere do Anexo 1:** hoje ela retorna Columbia Pictures **7**, Paramount Pictures 6 e Warner Bros. 5. O Anexo 1 mostra Columbia com 6. A ordem é a mesma; o número na tela segue a API.

### T7 — Dashboard: painel "intervalo entre vitórias de produtores"
- **Status:** 🟢 Concluído
- **Responsável:** angular-frontend
- **Depende de:** T5
- **Contexto:** O endpoint `maxMinWinIntervalForProducers` devolve `{ min: [...], max: [...] }`. O requisito pede tabelas com o maior e o menor intervalo; podem existir vários produtores em cada grupo. Referência visual: **Anexo 1**, card do canto inferior esquerdo. Os subtítulos "Maximum" e "Minimum" aparecem em fonte maior e sem negrito, cada um acima da sua tabela.
- **Arquivos envolvidos:** `src/app/features/dashboard/paineis/intervalo-produtores/intervalo-produtores.component.ts` (+ spec), `src/app/features/dashboard/paineis/intervalo-produtores/intervalo-produtores.service.ts` (+ spec), `src/app/features/dashboard/paineis/intervalo-produtores/tabela-intervalo-produtores.component.ts` (+ spec), `src/app/features/dashboard/dashboard.component.html`, `src/app/features/dashboard/dashboard.component.spec.ts`.
- **O que fazer:**
  1. `IntervaloProdutoresService` (provido no componente): `intervalos = rxResource({ stream: () => api.buscarIntervaloPremiosProdutores() })`.
  2. `TabelaIntervaloProdutoresComponent` (`app-tabela-intervalo-produtores`): inputs `titulo` (ex.: "Maximum") e `produtores: ProdutorComIntervalo[]`; renderiza `<h3>` + tabela com colunas **Producer**, **Interval**, **Previous Year**, **Following Year**; mensagem de vazio se a lista estiver vazia.
  3. `IntervaloProdutoresComponent` (`app-intervalo-produtores`): painel "Producers with longest and shortest interval between wins"; usa `app-estado-requisicao`; com dados, renderiza duas `app-tabela-intervalo-produtores`: "Maximum" (`max`) e "Minimum" (`min`).
  4. Incluir o painel na grade do dashboard (posição 3).
  5. Testes: tabela renderiza N linhas e os 4 valores corretos; vazio; componente exibe as duas tabelas com dados de exemplo (`max`: Matthew Vaughn, 13, 2002, 2015; `min`: Joel Silver, 1, 1990, 1991), incluindo caso com 2 produtores no mesmo grupo; carregando/erro; dashboard contém `app-intervalo-produtores`.
- **Critérios de aceite:**
  - [x] Card "Producers with longest and shortest interval between wins" com os subtítulos "Maximum" e "Minimum" e duas tabelas **Producer | Interval | Previous Year | Following Year**, como no Anexo 1. _Estrutura testada; conferência visual pendente._
  - [x] Todos os produtores de cada grupo exibidos.
  - [x] `npm test` passa.
- **Como validar:** `npm test -- intervalo-produtores`; `npm start`, conferir o painel no `/dashboard`.
- **Notas de execução:**
  - Executado em 2026-12-06 (log 018).
  - `IntervaloProdutoresService`: `@Service({ autoProvided: false })`, provido no componente, com `intervalos = rxResource(...)`.
  - `TabelaIntervaloProdutoresComponent`: só apresentação; template e estilo em arquivos próprios.
    - Bloco BEM `tabela-intervalo-produtores` no host.
    - Subtítulo `__titulo` em `<h3>` com 1,125rem e `font-weight: 400`, como no Anexo 1.
    - A tabela usa `aria-labelledby` apontando para o `<h3>`, com id único por instância, em vez de uma `<caption>` repetindo o texto.
    - Lista vazia: reutiliza o `app-estado-requisicao` com "No producers found".
    - `track $index`, porque o mesmo produtor pode aparecer mais de uma vez num grupo.
  - `IntervaloProdutoresComponent`: painel com o título do Anexo 1.
    - As duas tabelas ("Maximum" com `max`, "Minimum" com `min`) só aparecem com dados (`hasValue()`).
    - Carregando e erro usam o `app-estado-requisicao` do painel.
    - Espaço entre as tabelas com `.intervalo-produtores__grupo + .intervalo-produtores__grupo`.
  - Painel incluído na posição 3 da grade do dashboard.
  - Testes:
    - serviço (2);
    - tabela (7): subtítulo e `aria-labelledby`, colunas, linhas com os 4 valores, vazio e ids únicos;
    - painel (6): título, carregando, duas tabelas com os dados de exemplo, empate com 2 produtores no mesmo grupo e erro;
    - dashboard (+1): posição 3.
  - Resultados: 88/88 testes passando; 100% de cobertura em `src/app/features/dashboard`; `tsc` sem erros; build sem erros (`dashboard-routes` com 10,08 kB; inicial com 264,37 kB).
  - A API atual retorna exatamente os dados do Anexo 1: `max` Matthew Vaughn (13, 2002, 2015) e `min` Joel Silver (1, 1990, 1991).

### T8 — Dashboard: painel "vencedores por ano" com busca
- **Status:** 🟢 Concluído
- **Responsável:** angular-frontend
- **Depende de:** T5
- **Contexto:** Último painel: o usuário informa um ano num campo de busca e vê os filmes vencedores daquele ano (`GET /movies/winnersByYear?year=`). A requisição só ocorre após uma busca explícita com ano válido. Referência visual: **Anexo 1**, card do canto inferior direito ("List movie winners by year"). O campo numérico ocupa a largura toda, com placeholder "Search by year", e tem à direita um botão azul quadrado com ícone de lupa; abaixo, a tabela **Id | Year | Title** aparece só com o cabeçalho até a primeira busca.
- **Arquivos envolvidos:** `src/app/features/dashboard/paineis/vencedores-por-ano/vencedores-por-ano.component.ts` (+ `.html`, spec), `src/app/features/dashboard/paineis/vencedores-por-ano/vencedores-por-ano.service.ts` (+ spec), `src/app/features/dashboard/dashboard.component.html`, `src/app/features/dashboard/dashboard.component.spec.ts`.
- **O que fazer:**
  1. `VencedoresPorAnoService` (provido no componente): `anoBuscado = signal<number | undefined>(undefined)`; `vencedores = rxResource({ params: () => this.anoBuscado(), stream: ({ params }) => api.listarVencedoresPorAno(params) })` (sem `params` definido, o resource fica ocioso); método `buscar(ano: number)`.
  2. `VencedoresPorAnoComponent` (`app-vencedores-por-ano`): painel "List movie winners by year"; `<form>` em linha (flex) com `<input type="number">` de largura total, placeholder **"Search by year"** e `<label class="sr-only">Search by year</label>` associado, e, à direita, botão `type="submit"` azul quadrado (`.botao .botao--icone`) com ícone de lupa em SVG inline (`aria-hidden="true"`) e `aria-label="Search"`. Usar Signal Forms (`form()` + validadores `required`, `min(1900)`, `max(2100)` e inteiro) com a diretiva `[formField]`; no submit válido, chama `service.buscar(ano)`. Com ano inválido, exibe mensagem de validação abaixo do campo, ligada a ele por `aria-describedby`, e não chama a API.
  3. Resultado: tabela com colunas **Id**, **Year**, **Title**, sempre visível como no Anexo 1. Antes de qualquer busca, mostra só o cabeçalho, sem mensagem de vazio. Após uma busca sem resultados, mostra "No winners found for <ano>". Carregando e erro via `app-estado-requisicao`.
  4. Incluir o painel na grade do dashboard (posição 4).
  5. Testes: estado inicial mostra o cabeçalho Id/Year/Title sem linhas e sem requisição; busca válida dispara uma requisição com `year` correto e renderiza as linhas; Enter no campo dispara a busca; botão tem `aria-label="Search"`; ano vazio/fora do intervalo/não inteiro não dispara requisição e mostra validação; resultado vazio mostra a mensagem com o ano; erro exibido; nova busca substitui o resultado anterior; dashboard contém `app-vencedores-por-ano`.
- **Critérios de aceite:**
  - [x] Campo "Search by year" + botão azul quadrado com lupa + tabela **Id | Year | Title**, como no Anexo 1. _Estrutura testada; conferência visual pendente._
  - [x] Busca só com ano válido, por botão ou Enter.
  - [x] Tabela com os vencedores do ano buscado.
  - [x] Estados inicial (só cabeçalho), carregando, vazio e erro tratados.
  - [x] Campo com label e mensagem de erro acessíveis.
  - [x] `npm test` passa. _105/105 após a tradução das mensagens e a correção do import (log 020)._
- **Como validar:** `npm test -- vencedores-por-ano`; `npm start`, no `/dashboard` buscar 1990 (dois vencedores, conforme API atual), outro ano qualquer da lista e 1800 (validação, sem requisição na aba Network).
- **Notas de execução:**
  - Executado em 2026-12-06 (log 019).
  - `VencedoresPorAnoService`:
    - `anoBuscado` (signal) e `vencedores = rxResource({ params, stream })`; o resource fica `idle` até a primeira busca.
    - `buscar(ano)` chama `reload()` quando o ano é o mesmo da última busca, porque o signal ignora valores iguais e a busca não seria refeita.
  - Signal Forms (`@angular/forms/signals`, conferido no `node_modules` 22.3.2):
    - `form(signal<BuscaAno>({ ano: null }), schema, { submission: { action } })`;
    - validadores `required`, `min(1900)`, `max(2100)` e `validate` para ano inteiro, com mensagens em inglês;
    - `<form [formRoot]>` cancela o submit nativo e chama `submit()`, que marca o campo como tocado e só executa a `action` com o formulário válido. Isso vale para o botão e para o Enter;
    - `[formField]` no `<input type="number">`.
  - Limites em `vencedores-por-ano.const.ts` e modelo do formulário na interface `BuscaAno` (`busca-ano.ts`).
  - Acessibilidade:
    - `<label class="sr-only">` ligado por `for`/`id`;
    - mensagem de validação (só após interação ou tentativa de busca) ligada ao campo por `aria-describedby`, com `aria-invalid="true"`;
    - botão com `aria-label="Search"` e SVG da lupa com `aria-hidden`.
  - Ids do campo e da mensagem são únicos por instância (contador de módulo, como no `PainelComponent`).
  - Tabela **Id | Year | Title** sempre visível. Sem busca não aparece mensagem; busca sem resultado mostra "No winners found for <ano>"; carregando e erro via `app-estado-requisicao`.
  - Bloco BEM `vencedores-por-ano` (`__formulario`, `__busca`, `__campo`, `__erro-validacao`), com campo `flex: 1` e botão `.botao--icone` à direita.
  - Painel incluído na posição 4 da grade; a grade agora tem os 4 painéis do Anexo 1.
  - Testes:
    - serviço (4): ocioso sem busca, busca e mesma busca refeita com `reload()`;
    - componente (13): elementos acessíveis, estado inicial sem requisição, busca com `year` correto, 4 casos de validação sem requisição, validação removida, vazio com o ano, erro e nova busca substituindo a anterior;
    - dashboard (+1): posição 4 e 4 painéis.
    - O Enter é testado pelo evento `submit` do formulário, que é o que o navegador dispara ao pressionar Enter num campo com botão submit.
  - Resultados: 104/105 testes; 100% de cobertura em `src/app/features/dashboard`; `tsc` do app sem erros; build sem erros.
  - **Tamanho:** o chunk `dashboard-routes` passou de 10 kB para 68,16 kB (17,6 kB transferidos) por causa do Signal Forms. O inicial passou de 264 kB para 275 kB. Continua dentro do orçamento e com o carregamento lazy.
  - API atual para 1990: id 56 "The Adventures of Ford Fairlane" e id 57 "Ghosts Can't Do It".
  - **Problemas vindos do commit da T7, para decisão humana (não alterados):**
    - `TabelaIntervaloProdutoresComponent` foi movido para a subpasta `tabela-intervalo-produtores/`, mas o import do spec continua `../../../../model/...` (falta um nível). Isso quebra o `tsc -p tsconfig.spec.json`; o Jest roda mesmo assim.
    - A mensagem de vazio passou a ser `'Não há produtores com este intervalo.'`, mas o spec espera `'No producers found'`. A premissa do plano é ter os textos da interface em inglês.
    - `npm run format:check` acusa `anos-multiplos-vencedores.component.html` e `tabela-intervalo-produtores.component.html`.
  - **Ajuste pós-execução (log 020), a pedido do humano:** mensagens da interface traduzidas para o inglês e testes atualizados.
    - `MENSAGEM_ERRO_PADRAO`: "Could not load data. Please try again."
    - Padrão de `mensagemVazio` do `EstadoRequisicaoComponent`: "No data found".
    - Vazio da `TabelaIntervaloProdutoresComponent`: "No producers found".
    - Import do spec da tabela corrigido para a subpasta. `tsc` do spec sem erros; suíte com 105/105.

### T9 — Componente compartilhado de paginação
- **Status:** 🟢 Concluído
- **Responsável:** angular-frontend
- **Depende de:** T4
- **Contexto:** A lista de filmes tem paginação no servidor (`page` 0-based). O componente de paginação é só de apresentação: recebe a página atual e o total e emite a página escolhida. Referência visual: **Anexo 2**, rodapé da tabela. Os controles ficam centralizados numa faixa cinza-clara, nesta ordem: primeira (⏮), anterior (◀), números em janela de 5 (página atual com fundo azul e texto branco, as demais em texto cinza simples), próxima (▶) e última (⏭).
- **Arquivos envolvidos:** `src/app/shared/components/paginacao/paginacao.component.ts` (+ `.html`, spec).
- **O que fazer:**
  1. `PaginacaoComponent` (`app-paginacao`): inputs `paginaAtual = input.required<number>()` (0-based) e `totalPaginas = input.required<number>()`; `paginaAlteradaEmitter = output<number>()` (nome conforme convenção de EventEmitter).
  2. `computed()` `paginasVisiveis`: janela de exatamente 5 números (ou menos, se `totalPaginas < 5`) ao redor da página atual, sem passar dos limites. Exemplos com 14 páginas: atual 0 → 1–5; atual 6 → 5–9; atual 13 → 10–14.
  3. Template: `<nav aria-label="Pagination">` com botões, nesta ordem: primeira (⏮, `aria-label="First page"`), anterior (◀, `aria-label="Previous page"`), números (exibidos a partir de 1, `aria-label="Page N"`), próxima (▶, `aria-label="Next page"`) e última (⏭, `aria-label="Last page"`). Ícones em SVG inline ou caracteres com `aria-hidden="true"`. Primeira e anterior ficam desabilitados na primeira página; próxima e última, na última. A página atual tem `aria-current="page"`, fundo azul e texto branco; as demais são botões sem borda, em cinza. Tudo centralizado numa faixa cinza-clara, para o componente ser usado como rodapé da tabela (T10).
  4. Não renderiza nada quando `totalPaginas <= 1`.
  5. Testes: janela de páginas no início, meio e fim (exemplos do passo 2); menos de 5 páginas; cliques em primeira/anterior/número/próxima/última emitem o índice correto (0-based); estados desabilitados nas bordas; `aria-current` na página atual; nada renderizado com 0 ou 1 página.
- **Critérios de aceite:**
  - [x] Controles primeira/anterior/janela de 5 páginas/próxima/última na ordem e no estilo do Anexo 2. _Ordem testada; conferência visual na T10, quando o componente for usado na tabela._
  - [x] Navegação por todos os controles funcionando.
  - [x] Emissões 0-based; exibição 1-based.
  - [x] Acessível por teclado, com `aria-current` e `aria-label`.
  - [x] `npm test` passa.
- **Como validar:** `npm test -- paginacao`.
- **Notas de execução:**
  - Executado em 2026-12-06 (log 021).
  - `PaginacaoComponent` em `src/app/shared/components/paginacao/`, com template e estilo em arquivos próprios.
    - Inputs `paginaAtual`/`totalPaginas` e `paginaAlteradaEmitter = output<number>()`.
    - Computeds `paginasVisiveis`, `exibirPaginacao`, `isPrimeiraPagina` e `isUltimaPagina`.
    - `irParaPagina(pagina)` não emite quando a página já é a atual.
  - `TAMANHO_JANELA_PAGINAS = 5` em `paginacao.const.ts`.
  - Janela: começa em `paginaAtual - 2`, limitada a `[0, totalPaginas - 5]`, com no máximo 5 páginas. Exemplos do plano conferidos: 0 → 1–5; 6 → 5–9; 13 → 10–14.
  - Template:
    - `<nav aria-label="Pagination">` com `<ul>`/`<li>` e `<button type="button">` com `aria-label` (First/Previous/Page N/Next/Last page);
    - ícones em SVG inline com `aria-hidden="true"` e `focusable="false"`;
    - página atual com `aria-current="page"` e o modificador `paginacao__botao--atual`;
    - não renderiza nada com `totalPaginas <= 1`.
  - Estilo (bloco BEM `paginacao`):
    - faixa `--cor-tabela-cabecalho-fundo` com borda e sem borda superior, para encostar na tabela;
    - controles centralizados, botões sem borda em `--cor-texto-secundario`, atual em azul com texto branco;
    - alvo mínimo de 24×24 px (WCAG 2.5.8);
    - desabilitados com opacidade 0,45 (controles desabilitados não têm exigência de contraste).
  - Contraste: texto cinza na faixa 5,65:1; branco no azul 5,80:1; azul da página atual contra a faixa 4,89:1.
  - Testes (24): janela no início/meio/fim (5 casos), menos de 5 páginas, nada com 0 ou 1 página, ordem dos controles e `aria-label`, `aria-current` único, estados desabilitados nas bordas e no meio, emissões 0-based dos 5 tipos de clique, sem emissão na página atual nem em botões desabilitados.
  - Resultados: suíte com 126/126 testes; 100% de cobertura no componente; `tsc` (app e spec) e build sem erros. O componente ainda não está em uso, então não entra no bundle até a T10.

### T10 — Lista de filmes: tabela paginada
- **Status:** 🟢 Concluído
- **Responsável:** angular-frontend
- **Depende de:** T3, T4, T9
- **Contexto:** Substitui a página provisória de `/lista` pela listagem real, paginada no servidor com 15 itens por página. Os filtros entram na T11, então o estado já deve prever `year` e `winner`, e o `<thead>` já deve ter a estrutura de duas linhas que vai receber os filtros. Referência visual: **Anexo 2**.
- **Arquivos envolvidos:** `src/app/features/lista-filmes/lista-filmes.component.ts` (+ `.html`, spec), `src/app/features/lista-filmes/lista-filmes.service.ts` (+ spec), `src/app/features/lista-filmes/lista-filmes.const.ts`.
- **O que fazer:**
  1. `TAMANHO_PAGINA_FILMES = 15` em `lista-filmes.const.ts`.
  2. `ListaFilmesService` (provido no componente): estado em signals `pagina = signal(0)`, `ano = signal<number | undefined>(undefined)`, `vencedor = signal<boolean | undefined>(undefined)`; `filtro = computed<FiltroFilmes>(...)`; `filmes = rxResource({ params: () => this.filtro(), stream: ({ params }) => api.listarFilmes(params) })`; `totalPaginas = computed(() => this.filmes.value()?.totalPages ?? 0)`; método `irParaPagina(pagina: number)`.
  3. `ListaFilmesComponent`, conforme o Anexo 2: card branco (`app-painel` com título "List movies"; ou `<h1>List movies</h1>` em negrito acima de um card `.painel`, o que ficar mais próximo do anexo, mantendo um único `h1` na página) com uma tabela de colunas **ID**, **Year**, **Title**, **Winner?**, com cabeçalhos centralizados. O `<thead>` tem duas linhas: na primeira, os títulos, com `rowspan="2"` em ID e Title; na segunda, as células sob "Year" e "Winner?", que ficam vazias nesta tarefa e recebem os filtros na T11. Linhas zebradas; Winner? exibido como "Yes"/"No". `app-paginacao` fica no rodapé da tabela (`<tfoot>` com `colspan="4"`, ou logo abaixo dentro da mesma borda), ligado a `service.pagina()`/`service.totalPaginas()` e emitindo para `irParaPagina`. `app-estado-requisicao` para carregando/erro/vazio. Manter a tabela anterior visível durante o carregamento da próxima página (usar `filmes.value()` enquanto `isLoading()`), evitando "pulo" de layout.
  4. Testes:
     - serviço: filtro inicial `{ page: 0, size: 15 }`; `irParaPagina(2)` atualiza o filtro; `totalPaginas` derivado da resposta;
     - componente: cabeçalhos ID/Year/Title/Winner?; primeira requisição com `page=0&size=15`; renderiza 15 linhas com "Yes"/"No"; paginação renderizada no rodapé; clicar na página 2 dispara `page=1`; carregando/erro/vazio.
- **Critérios de aceite:**
  - [x] Título "List movies" e tabela **ID | Year | Title | Winner?** com linhas zebradas e paginação no rodapé, como no Anexo 2. _Estrutura testada; conferência visual pendente._
  - [x] 15 itens por página.
  - [x] Paginação no servidor funcionando (206 filmes → 14 páginas, conforme API atual).
  - [x] Estados de carregando, erro e vazio.
  - [x] `npm test` passa.
- **Como validar:** `npm test -- lista-filmes`; `npm start`, abrir `/lista`, comparar com o Anexo 2 (primeira página começa em "1 · 1980 · Can't Stop the Music · Yes", conforme API atual), navegar entre páginas e conferir na aba Network os parâmetros `page` e `size`.
- **Notas de execução:**
  - Executado em 2026-12-06 junto com a T11, **a pedido do humano** (log 022). O protocolo prevê uma tarefa por vez; as duas ficam 🟡 até a validação.
  - `TAMANHO_PAGINA_FILMES = 15` em `lista-filmes.const.ts`.
  - `ListaFilmesService` (`@Service({ autoProvided: false })`, provido no componente):
    - signals `pagina`, `ano` e `vencedor`; `filtro` computado; `filmes = rxResource({ params: filtro, stream })`; `irParaPagina`.
    - **Decisão:** o plano previa `totalPaginas = filmes.value()?.totalPages`. Como o resource fica sem valor enquanto a próxima página carrega, a tabela e a paginação sumiriam a cada troca. Por isso foi criado `paginaExibida` (`linkedSignal`), que guarda a última página recebida e é limpo em caso de erro; `totalPaginas` e as linhas vêm dele.
  - `ListaFilmesComponent`, com template e estilo em arquivos próprios:
    - `<section class="painel">` com `<h1 class="painel__titulo">List movies</h1>`, único `h1` da página. Não foi usado o `app-painel`, porque ele gera `h2`;
    - tabela `table-layout: fixed` (4 colunas iguais, como no Anexo 2), cabeçalhos centralizados e `<caption class="sr-only">`;
    - `<thead>` de duas linhas: ID e Title com `rowspan="2"`; a segunda linha tem as células dos filtros sob Year e Winner?;
    - Winner? exibido como "Yes"/"No", linhas zebradas pelo `.tabela__linha`;
    - `app-paginacao` logo abaixo da tabela, como faixa de rodapé (a borda superior é a da tabela), ligado a `pagina()`/`totalPaginas()`/`irParaPagina`;
    - `app-estado-requisicao` com "No movies found" no vazio; o vazio só aparece quando a carga termina.
  - API atual: 206 filmes, 14 páginas; o primeiro item é "1 · 1980 · Can't Stop the Music · Yes".
  - Testes: serviço (filtro inicial, total de páginas, `irParaPagina`, página mantida durante a carga e limpa no erro) e componente (h1 único, cabeçalho de 2 linhas com `rowspan`, primeira requisição `page=0&size=15`, carregando, 15 linhas com Yes/No, paginação logo após a tabela, página 2 → `page=1` mantendo as linhas até a resposta, erro, vazio sem paginação).

### T11 — Lista de filmes: filtros por ano e por vencedor
- **Status:** 🟢 Concluído
- **Responsável:** angular-frontend
- **Depende de:** T10
- **Contexto:** A demanda exige dois filtros na lista: por ano e por vencedor. A API aceita `year` e `winner` opcionais em `/movies`. Ao mudar filtro, a paginação volta para a primeira página. Referência visual: **Anexo 2**. Os filtros ficam **dentro do cabeçalho da tabela**, na segunda linha do `<thead>` criada na T10: sob "Year", um input de largura total com placeholder "Filter by year"; sob "Winner?", um select de largura total com valor padrão "Yes/No".
- **Arquivos envolvidos:** `src/app/features/lista-filmes/filtros-filmes/filtro-ano.component.ts` (+ spec), `src/app/features/lista-filmes/filtros-filmes/filtro-vencedor.component.ts` (+ spec), `src/app/features/lista-filmes/filtro-vencedor.enum.ts`, `src/app/features/lista-filmes/lista-filmes.service.ts` (+ spec), `src/app/features/lista-filmes/lista-filmes.component.html` (+ spec).
- **O que fazer:**
  1. `FiltroVencedorEnum { TODOS = 'todos', SIM = 'sim', NAO = 'nao' }` e conversão para `boolean | undefined` num método do serviço (`converterFiltroVencedor`).
  2. `ListaFilmesService`: métodos `filtrarPorAno(ano: number | undefined)` e `filtrarPorVencedor(filtro: FiltroVencedorEnum)`, ambos atualizando o filtro e voltando `pagina` para 0.
  3. Como os filtros ficam em células diferentes do `<thead>`, criar dois componentes pequenos, cada um usado dentro do seu `<th>`/`<td>` da segunda linha do cabeçalho:
     - `FiltroAnoComponent` (`app-filtro-ano`): `<input type="number">` de largura total com placeholder **"Filter by year"** e `aria-label="Filter by year"` (ou `<label class="sr-only">`). Output `anoAlteradoEmitter`. O ano é emitido com debounce de 400 ms e só quando o campo está vazio (limpa o filtro → `undefined`) ou tem um ano inteiro de 4 dígitos; valor inválido mostra mensagem de validação curta e não emite. Usar Signal Forms; para o debounce, usar `toObservable` + `debounceTime` ou o `debounce` do Signal Forms, se disponível.
     - `FiltroVencedorComponent` (`app-filtro-vencedor`): `<select>` de largura total com `aria-label="Filter by winner"` e as opções **"Yes/No"** (`TODOS`, padrão), **"Yes"** (`SIM`) e **"No"** (`NAO`). Output `vencedorAlteradoEmitter`, que emite na mudança.
  4. Em `lista-filmes.component.html`, colocar `app-filtro-ano` na célula sob "Year" e `app-filtro-vencedor` na célula sob "Winner?" (segunda linha do `<thead>`, como no Anexo 2), ligando os outputs a `filtrarPorAno`/`filtrarPorVencedor`. Os filtros **não** ficam acima da tabela.
  5. Testes:
     - serviço: filtrar por ano/vencedor atualiza o filtro e zera a página; conversão do enum para `true`/`false`/`undefined`;
     - `FiltroAnoComponent`: placeholder "Filter by year"; debounce (usar `jest.useFakeTimers()` e `jest.advanceTimersByTime(400)`); ano inválido não emite; limpar o campo emite `undefined`;
     - `FiltroVencedorComponent`: opções "Yes/No", "Yes", "No" nessa ordem, com "Yes/No" como padrão; a mudança emite o enum correto;
     - lista: os filtros são renderizados dentro do `<thead>` (sob Year e Winner?); com filtros aplicados, a requisição inclui `year`/`winner` corretos e `page=0`; com "Yes/No", o parâmetro `winner` não é enviado; combinação ano + vencedor.
- **Critérios de aceite:**
  - [x] Filtros dentro do cabeçalho da tabela, sob "Year" ("Filter by year") e sob "Winner?" (select "Yes/No"), como no Anexo 2. _Estrutura testada; conferência visual pendente._
  - [x] Filtro por ano e por vencedor funcionam isolados e combinados.
  - [x] Mudar filtro volta para a página 1 (page=0).
  - [x] Parâmetros opcionais omitidos quando não filtrados.
  - [x] Campos com nome acessível (`aria-label` ou label oculto) e validação acessível.
  - [x] `npm test` passa.
- **Como validar:** `npm test -- lista-filmes`; `npm start`, comparar o cabeçalho da tabela com o Anexo 2; em `/lista` filtrar ano 1990 (poucos resultados, uma página), vencedor "Yes", combinação 1990 + "Yes" (dois filmes), limpar filtros; conferir na aba Network os parâmetros enviados.
- **Notas de execução:**
  - Executado em 2026-12-06 junto com a T10, **a pedido do humano** (log 022).
  - `FiltroVencedorEnum` em `src/app/features/lista-filmes/filtro-vencedor.enum.ts`.
  - `ListaFilmesService`: `filtrarPorAno`, `filtrarPorVencedor` (ambos zeram a página) e `converterFiltroVencedor` (TODOS → `undefined`, SIM → `true`, NAO → `false`). A `FilmesApi` omite `year`/`winner` indefinidos.
  - Pasta `filtros-filmes/`:
    - `filtros-filmes.const.ts`: `DEBOUNCE_FILTRO_ANO_MS = 400` e `OPCOES_FILTRO_VENCEDOR`; interface `OpcaoFiltroVencedor`.
    - `FiltroAnoComponent`: `<input type="number">` com placeholder e `aria-label` "Filter by year", via Signal Forms (`form` + `validate`: vazio é válido; preenchido, precisa ser inteiro de 4 dígitos, "Enter a 4-digit year.").
      - O output `anoAlteradoEmitter` usa `outputFromObservable(toObservable(valor).pipe(debounceTime(400), filter(válido), map, startWith(undefined), distinctUntilChanged(), skip(1)))`. Assim, limpar o campo emite `undefined` só se havia filtro, e o mesmo ano não é emitido duas vezes.
      - Mensagem de validação exibida enquanto o valor é inválido (não há botão de envio), ligada por `aria-describedby`, com `aria-invalid`.
    - `FiltroVencedorComponent`: `<select>` com `aria-label="Filter by winner"` e opções "Yes/No" (padrão), "Yes" e "No"; `vencedorAlteradoEmitter` emite no `change`.
  - Na lista, os filtros ficam na segunda linha do `<thead>`, sob Year e Winner?, ligados a `filtrarPorAno`/`filtrarPorVencedor`.
  - API atual: 1990 + "Yes" → 2 filmes ("The Adventures of Ford Fairlane", "Ghosts Can't Do It"); ano sem filmes → página vazia com `totalPages: 0`.
  - Testes:
    - serviço: filtros zeram a página, ano removido com `undefined`, combinação ano + vencedor e conversão do enum (3 casos);
    - `FiltroAnoComponent` (com `jest.useFakeTimers()`): placeholder e `aria-label`, sem emissão inicial, debounce de 400 ms, só o último valor na digitação rápida, 3 casos inválidos sem emissão e com validação acessível, limpar emite `undefined`, sem repetir o mesmo ano;
    - `FiltroVencedorComponent`: nome acessível, opções na ordem, "Yes/No" padrão e emissão dos 3 valores;
    - lista: filtros na segunda linha do `thead`; "Yes" → `winner=true&page=0` (saindo da página 3); "No" → `winner=false`; "Yes/No" omite `winner`; ano → `year=1990&page=0` após o debounce; ano + vencedor combinados.
  - Nos testes de filtro da lista, os timers falsos são ligados antes de criar o componente, porque o `debounceTime` reaproveita o timer agendado na criação; e o `whenStable` é trocado por `jest.advanceTimersByTimeAsync(0)`, porque não conclui com timers falsos.
  - Resultados (T10 + T11): suíte com 169/169 testes; 100% de cobertura em `src/app/features/lista-filmes`; `tsc` (app e spec) e build sem erros. Chunks: `lista-filmes-routes` com 10,52 kB e `dashboard-routes` com 11,24 kB; inicial com 286,85 kB. O Signal Forms, agora usado nas duas rotas, saiu dos chunks lazy e foi para um chunk compartilhado carregado no início (+11 kB no inicial).

### T12 — Acabamento: responsividade, acessibilidade e cobertura
- **Status:** 🟢 Concluído
- **Responsável:** angular-frontend
- **Depende de:** T2, T6, T7, T8, T11
- **Contexto:** Com todas as funcionalidades prontas, falta garantir a qualidade transversal: acessibilidade (AXE/WCAG AA), responsividade, budgets de build e a cobertura de testes exigida ("testes unitários de todas as funcionalidades").
- **Arquivos envolvidos:** `jest.config.js`, `src/styles.scss`, componentes e specs que precisarem de ajuste.
- **O que fazer:**
  1. Adicionar `coverageThreshold` global de 80% (statements, branches, functions, lines) em `jest.config.js` e excluir da cobertura arquivos sem lógica (`src/main.ts` já está fora; avaliar `*.routes.ts` e `*.const.ts` apenas se necessário, registrando nas notas).
  2. Rodar `npm run test:coverage` e criar os testes que faltarem até atingir o limite, priorizando branches de serviços e estados de componentes.
  3. Revisar acessibilidade em todas as views sem alterar o visual dos Anexos 1 e 2: hierarquia de títulos (`h1` por view, oculto no dashboard; `h2` por painel), `<caption>`/`scope` nas tabelas (incluindo o `<thead>` de duas linhas com filtros da lista), nomes acessíveis dos campos e botões de ícone, `aria-current`, foco visível, contraste AA do azul e dos cinzas definidos em `styles.scss` (se o azul do anexo não passar no AA, escurecer o mínimo necessário e registrar nas notas). Rodar o AXE (extensão do navegador ou Lighthouse) em `/dashboard` e `/lista` e corrigir as violações.
  4. Conferir o layout em 375 px, 768 px e 1280 px de largura (tabelas com rolagem horizontal em telas pequenas, sem quebrar a página).
  5. Rodar `npm run build` e garantir que nenhum budget é excedido (inclusive `anyComponentStyle`).
  6. Remover código morto, `console.log` e imports sem uso.
- **Critérios de aceite:**
  - [x] `npm run test:coverage` passa com o limite de 80% configurado.
  - [x] Nenhuma violação AXE nas duas views (resultado registrado nas notas). _AXE rodado via Jest/jsdom; a verificação no navegador fica para a T14._
  - [x] Layout utilizável em 375, 768 e 1280 px. _Conferido por cálculo das larguras; a conferência visual no DevTools fica para o humano._
  - [x] `npm run build` sem erros nem avisos de budget.
- **Como validar:** `npm run test:coverage` (ver resumo e `coverage/lcov-report/index.html`); `npm run build`; `npm start` + AXE/Lighthouse nas duas views; DevTools em modo responsivo.
- **Notas de execução:**
  - Executado em 2026-12-06 (log 023).
  - **Cobertura:**
    - `coverageThreshold` global de 80% (statements, branches, functions, lines) em `jest.config.js`.
    - `src/app/model/**` excluído da cobertura: são só classes de contrato da API, com campos e sem lógica, usadas como tipo (0% de statements sem significado).
    - `*.routes.ts` e `*.const.ts` não precisaram ser excluídos (já com 100%).
    - Resultado: 100% em statements, branches, functions e lines; 174 testes. Nenhum teste extra foi necessário para o limite.
  - **AXE:**
    - Sem navegador no ambiente de execução. Foi adicionado o `axe-core` (^4.14.1) como devDependency, e criado o `src/app/acessibilidade.spec.ts`. Ele renderiza o `App` completo (skip link, cabeçalho, menu e conteúdo) com as rotas reais e respostas de exemplo da API, e roda o AXE com as tags `wcag2a/aa`, `wcag21a/aa`, `wcag22aa` e `best-practice`.
    - Cenários: `/dashboard`; `/dashboard` com busca realizada e com erro de validação; `/lista`; `/lista` com erro de validação no filtro por ano. Resultado: **0 violações** nos 4.
    - O teste foi validado removendo um `aria-label` de propósito (o AXE acusou `button-name`).
    - Limitação: o jsdom não calcula cores nem layout, então a regra `color-contrast` fica desligada nesse teste. O contraste foi calculado à parte, abaixo. Recomenda-se rodar o AXE/Lighthouse no navegador na T14.
  - **Contraste (WCAG AA):** texto 15,43:1; cabeçalho do app 11,51:1; menu 6,02:1 (ativo 5,22:1); texto no cabeçalho da tabela 13,01:1; botão e página atual 5,80:1; erro 6,50:1; texto secundário 6,70:1; paginação 5,65:1.
    - **Ajuste:** a borda dos campos (`--cor-borda-campo`) tinha 2,80:1 sobre o cabeçalho cinza da tabela, onde ficam os filtros da lista (mínimo 3:1, WCAG 1.4.11). Foi escurecida o mínimo necessário: `#868e96` → `#818890` (3,02:1 no cabeçalho e 3,58:1 no branco). O azul do anexo (`#0062cc`) já passava.
  - **Revisão manual:** um `h1` por view (oculto no dashboard), `h2` por painel e `h3` nos grupos Maximum/Minimum; todas as tabelas com `<caption>` (ou `aria-labelledby` nas de produtores) e `th scope="col"`; nomes acessíveis em campos, select e botões de ícone; `aria-current` no menu e na paginação; foco visível global (`:focus-visible`).
  - **Responsividade:**
    - Nova utilidade global `.rolagem-horizontal` (`overflow-x: auto`) em `styles.scss`.
    - A tabela da lista fica dentro dela, com `tabindex="0"`, `role="region"` e `aria-label="Movies table"` (regra `scrollable-region-focusable`). A tabela tem `min-width: 30rem`; a paginação fica fora da área de rolagem, sempre visível.
    - Larguras calculadas para o conteúdo (descontando menu, paddings e card):
      - 375 px: ~303 px. A lista rola na horizontal; os painéis do dashboard ficam em 1 coluna e as tabelas cabem com quebra de texto.
      - 768 px: ~490 px. A lista cabe sem rolar; o dashboard fica em 1 coluna.
      - 1280 px: dashboard em 2 colunas com ~470 px por card; a lista ocupa a largura toda.
    - Conferência visual no DevTools fica para o humano.
  - **Build:** sem erros nem avisos de budget. Inicial com 286,89 kB (77,8 kB transferidos), abaixo do aviso de 500 kB; nenhum estilo de componente perto do limite de 4 kB.
  - **Limpeza:** `tsc --noUnusedLocals --noUnusedParameters` (app e spec) sem ocorrências; nenhum `console.log` (só o `console.error` padrão do `main.ts`, que trata erro de bootstrap).
    - `npm run format` aplicado nos 6 arquivos que estavam fora do padrão (mudanças só de indentação e quebra de linha final): `anos-multiplos-vencedores`, `tabela-intervalo-produtores`, `estado-requisicao`, `painel`, `filtro-ano` (HTML) e `opcoes-filtro-vencedor.const.ts`. `format:check` agora passa no projeto inteiro.
  - Não alterado: o Signal Forms ficou num chunk compartilhado carregado no início (+11 kB desde a T11). Está bem abaixo do budget, e separar exigiria reorganizar os imports sem ganho relevante.

### T13 — README com instruções do projeto
- **Status:** 🟢 Concluído
- **Responsável:** angular-frontend
- **Depende de:** T12
- **Contexto:** A demanda exige um README com instruções para rodar o projeto. O README atual é o padrão do Angular CLI, em inglês, e cita e2e inexistente.
- **Arquivos envolvidos:** `README.md`.
- **O que fazer:**
  1. Reescrever o `README.md` em português com: descrição do projeto (Golden Raspberry Awards, categoria Pior Filme); funcionalidades (dashboard com os 4 painéis; lista com paginação e filtros); pré-requisitos (Node 22 e npm 10, versões do `package.json`); instalação (`npm install`); execução (`npm start` → `http://localhost:4200`); testes (`npm test`, `npm run test:watch`, `npm run test:coverage` e limite de cobertura); build (`npm run build` → `dist/`); API consumida (URL base, endpoints usados, link do Swagger) e como trocar a URL base (`API_BASE_URL`; proxy, se tiver sido adotado na T3); estrutura de pastas resumida; tecnologias e decisões principais.
  2. Remover as seções genéricas do CLI que não se aplicam (scaffolding, e2e).
- **Critérios de aceite:**
  - [x] Seguindo só o README, um desenvolvedor instala, roda, testa e gera o build.
  - [x] Comandos citados existem em `package.json`.
  - [x] Sem menção a e2e ou Vitest.
- **Como validar:** ler o README e executar os comandos em sequência num clone limpo (`npm ci`, `npm test`, `npm start`, `npm run build`).
- **Notas de execução:**
  - Executado em 2026-12-06 (log 024).
  - `README.md` reescrito em português, seguindo também os pedidos do humano para esta tarefa: instruções de todos os scripts do `package.json`, e seções sobre as pastas `logs/` e `planos/`.
  - Seções: descrição e funcionalidades; pré-requisitos; instalação (`npm install` / `npm ci`); tabela com os 8 scripts e detalhes de execução, testes, cobertura, build e formatação; API consumida (URL base, 5 endpoints, link do Swagger); troca da URL; estrutura de pastas; tecnologias e decisões; pastas `planos/` e `logs/`.
  - **Diferenças em relação ao texto da tarefa:**
    - Pré-requisito de Node: o Angular 22 exige `^22.22.3 || ^24.15.0 || >=26` (campo `engines` de `@angular/core` e `@angular/cli`), mais específico que "Node 22". O npm segue o `packageManager` (`npm@10.9.8`).
    - Troca da URL base: o `API_BASE_URL` foi substituído por environments no log 013, então o README explica `environment.ts`/`environment.development.ts` e o `fileReplacements`. Não há proxy (a API libera CORS).
    - O build sai em `dist/golden-raspberry-list/browser/` (conferido).
  - Seções do CLI removidas (scaffolding, e2e, recursos adicionais); o README não menciona e2e nem Vitest.
  - **Validação num clone limpo** (feito no scratchpad e apagado em seguida), seguindo só o README: `npm ci` (710 pacotes); `npm test` (174/174); `npm test -- lista-filmes` (46/46); `npm run test:coverage` (100%); `npm run build` (sem erros nem avisos); `npm run format:check` (ok); `npm start` (servidor respondeu 200 com o `<app-root>` e o título "Golden Raspberry Awards", e foi desligado em seguida).
  - Links do Swagger conferidos: `https://challenge.outsera.tech/swagger-ui/index.html` e `/v3/api-docs` respondem 200.

### T14 — Conferência final contra os Anexos 1 e 2 e os requisitos
- **Status:** 🟢 Concluído
- **Responsável:** humano
- **Depende de:** T13
- **Contexto:** Conferência final da aplicação inteira contra os layouts de referência ([Anexo 1](anexos/anexo-1-dashboard.png) e [Anexo 2](anexos/anexo-2-lista-filmes.png)) e contra os requisitos da demanda. Cada tarefa de UI já foi validada contra o seu anexo; aqui se confere o conjunto.
- **Arquivos envolvidos:** `planos/anexos/anexo-1-dashboard.png`, `planos/anexos/anexo-2-lista-filmes.png` (conferência; ajustes viram novas tarefas no plano).
- **O que fazer:**
  1. Abrir `/dashboard` ao lado do Anexo 1 e conferir: cabeçalho "Frontend Angular Test"; menu lateral com "Dashboard" em azul; grade 2x2 na ordem anos / estúdios / produtores / vencedores por ano; títulos dos cards; colunas (Year | Win Count; Name | Win Count; Producer | Interval | Previous Year | Following Year com subtítulos Maximum/Minimum; Id | Year | Title); campo "Search by year" com botão azul de lupa; estilo de cards e tabelas.
  2. Abrir `/lista` ao lado do Anexo 2 e conferir: "List" em azul no menu; título "List movies"; colunas ID | Year | Title | Winner?; filtros "Filter by year" e select "Yes/No" dentro do cabeçalho da tabela; 15 linhas zebradas com "Yes"/"No"; paginação ⏮ ◀ 1–5 ▶ ⏭ centralizada no rodapé, com a página atual em azul.
  3. Conferir os requisitos: 4 painéis do dashboard; top 3 estúdios; maior e menor intervalo de produtores; busca de vencedores por ano; lista paginada com filtros por ano e vencedor; menu com links; testes unitários (`npm run test:coverage`); README.
  4. Registrar cada divergência como nova tarefa (T15, T16...) neste plano, com responsável `angular-frontend`.
- **Critérios de aceite:**
  - [x] `/dashboard` equivalente ao Anexo 1 e `/lista` equivalente ao Anexo 2, ou divergências registradas como novas tarefas.
  - [x] Todos os requisitos da demanda conferidos.
- **Como validar:** checklist acima executado pelo humano com `npm start`.
- **Notas de execução:**
  - Conferência manual realizada pelo humano em 2026-12-06, com **100% de aproveitamento**, conforme informado por ele (registrado no log 025).
  - Nenhuma divergência foi apontada; portanto, nenhuma nova tarefa (T15+) foi criada.

---

## Protocolo de execução (para os agentes executores)

1. Leia o plano inteiro antes de começar.
2. Pegue **somente a primeira tarefa 🔴 Pendente** cujas dependências estejam 🟢 Concluídas.
3. Mude o status dela para 🟡 **Em desenvolvimento**, na seção da tarefa e no quadro de status.
4. Execute **apenas o que a tarefa descreve**. Se descobrir algo fora do escopo, registre em "Notas de execução" e não faça.
5. Ao terminar, preencha "Notas de execução", marque os critérios de aceite atendidos e **pare**. A tarefa continua 🟡 até a validação humana.
6. **Só depois da aprovação explícita do humano**, mude o status para 🟢 **Concluído** e atualize o "Status geral".
7. Se o humano reprovar, ajuste a tarefa e volte ao passo 5.
8. Nunca inicie a próxima tarefa sem a anterior estar 🟢 Concluída.
9. Cada execução gera um log em `logs/` conforme o `CLAUDE.md` (`logs/AAAA-MM-DD_NNN_descricao-curta.md`, modelo `logs/_MODELO.md` e entrada no índice de `logs/README.md`), citando a tarefa (T#) executada.
10. Commits só quando o humano pedir, em Conventional Commits, um por tarefa.
