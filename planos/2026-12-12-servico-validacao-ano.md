# Plano: Serviço compartilhado de validação de ano (vencedores-por-ano e filtro-ano)

> **Criado em:** 2026-12-12 · **Origem:** prompt (ajustes em `app-vencedores-por-ano` e `app-filtro-ano`)
> **Status geral:** 2/3 concluídas

## Objetivo
Centralizar as regras de validação do campo "ano" em um serviço global em `shared/`, com mensagens específicas para menos e para mais de 4 dígitos, e aplicá-lo nos componentes `VencedoresPorAnoComponent` e `FiltroAnoComponent`. A mensagem de validação passa a aparecer só depois de uma ação do usuário (sair do campo, Enter ou submit) e some quando ele digita de novo.

## Escopo
- **Inclui:**
  - Novo serviço `ValidacaoAnoService` em `src/app/shared/services/validacao-ano/`, com estas regras: ano inteiro, mínimo de 4 dígitos, máximo de 4 dígitos e faixa de 1000 até o ano atual.
  - Token `ANO_ATUAL` para injetar o ano corrente (testável).
  - `VencedoresPorAnoComponent`: usar o serviço, remover `mensagemIntervalo`, as regras `min`/`max` e a validação de inteiro locais, e exibir a mensagem só por blur, Enter ou submit.
  - `FiltroAnoComponent`: usar o serviço, remover `isAnoValido` e exibir a mensagem só por blur ou Enter.
  - Atualização dos testes unitários afetados (`*.spec.ts` dos dois componentes e `src/app/acessibilidade.spec.ts`).
- **Não inclui:**
  - Mudar a emissão do filtro por ano: continua automática, 400 ms depois da última digitação e só com valor válido.
  - Mudar `VencedoresPorAnoService`, `ListaFilmesService`, layout ou estilos (as classes de erro atuais continuam).
  - Validar outros campos ou formulários.

## Premissas e decisões
- **Faixa única (decisão do usuário):** os dois campos aceitam de **1000 até o ano atual**. Hoje o vencedores aceita 1900–2100 e o filtro aceita 1000–9999. **Isso muda o comportamento:** por exemplo, 1950 passa a ser válido no vencedores e 2030 passa a ser inválido nos dois campos.
- **Campo vazio no vencedores (decisão do usuário):** enviar o formulário (Enter ou botão) com o campo vazio continua exibindo `Enter a year to search.` e não busca. Essa regra (`required`) fica no componente, não no serviço. Sair do campo (blur) com ele vazio não exibe nada.
- **Emissão do filtro (decisão do usuário):** não muda. Só a **exibição** da mensagem depende de blur ou Enter.
- **"Toda nova interação deve limpar a mensagem"** quer dizer: qualquer alteração do valor (evento `input`) esconde a mensagem até o próximo blur, Enter ou submit. Entendemos que "para confundir usuário" no pedido quer dizer "para **não** confundir o usuário".
- **"Caso tenha algum número digitado":** blur e Enter só exibem a mensagem quando o valor do campo não é `null`.
- **No vencedores, o Enter dentro do campo já dispara o submit do `<form>`.** Por isso, Enter com o campo vazio cai no caso do campo obrigatório (decisão acima).
- **Contagem de dígitos:** é feita sobre `String(Math.abs(ano))`, com o valor já numérico (`type="number"`). Portanto `0999` vira `999` e mostra a mensagem de mínimo de dígitos. Um número negativo como `-1999` cai na mensagem de faixa.
- **Ordem das regras** (só a primeira que falhar é exibida): inteiro → mínimo de dígitos → máximo de dígitos → faixa.
- **Mensagens** (em inglês, como o resto da interface):
  | Regra (`kind`)      | Mensagem                                         |
  |---------------------|--------------------------------------------------|
  | `anoInteiro`        | `Enter a whole year, without decimals.`          |
  | `anoMinimoDigitos`  | `The year must have at least 4 digits.`          |
  | `anoMaximoDigitos`  | `The year must have at most 4 digits.`           |
  | `anoForaIntervalo`  | `Enter a year between 1000 and <ano atual>.`     |
  | `required` (só no vencedores, no componente) | `Enter a year to search.` |
- **Ano atual:** vem de um `InjectionToken<number>` chamado `ANO_ATUAL`, com `factory: () => new Date().getFullYear()`, para que os testes fixem o valor (ex.: `2026`) com `{ provide: ANO_ATUAL, useValue: 2026 }`.
- **Serviço global:** `@Service()` do Angular v22, sem `autoProvided: false`, portanto um singleton em `root`. É diferente dos serviços de feature, que são providos no componente.
- **Formato do retorno:** o serviço devolve `{ kind, message } | undefined`, compatível com o retorno de `validate()` de `@angular/forms/signals`. Os componentes o usam direto dentro de `validate(caminho.ano, ...)`.
- **Convenções:** seguir a skill `conventions-front-end` (nomes em português, ordem dos membros da classe, sinônimos de métodos como `exibir`/`ocultar`/`is`) e o `CLAUDE.md` do projeto (signals, `inject()`, controle de fluxo nativo).
- **Logs:** cada tarefa executada deve gerar o log em `logs/`, conforme o `CLAUDE.md` (modelo `logs/_MODELO.md` + índice em `logs/README.md`).

## Riscos e pontos de atenção
- **Mudança de faixa no vencedores:** os testes que usam `1800` como inválido (`vencedores-por-ano.component.spec.ts` e `acessibilidade.spec.ts`) vão passar a tratá-lo como válido. É preciso trocar por valores inválidos na nova regra (ex.: `999`, `10000`, `3000`).
- **Teste de acessibilidade do filtro:** `acessibilidade.spec.ts` digita `19` e espera a mensagem na hora. Com a nova regra, só aparece depois do blur, então o teste deve disparar `blur`.
- **Ano atual nos testes:** sem sobrescrever `ANO_ATUAL`, os testes ficam dependentes da data. Fixe o valor em todos os specs que verificam a mensagem de faixa.
- **`formRoot` marca o campo como tocado no submit:** a exibição não deve mais depender de `touched()`, e sim do novo sinal de visibilidade. Caso contrário, a mensagem não some ao digitar.
- **Acessibilidade:** `aria-invalid` e `aria-describedby` precisam acompanhar a mensagem **visível**, não o estado de validade do campo. Caso contrário, o leitor de tela anunciaria um erro que não aparece na tela.
- **Constantes antigas:** `vencedores-por-ano.const.ts` (`ANO_MINIMO_BUSCA`, `ANO_MAXIMO_BUSCA`) deixa de ser usado. Confirme com `grep` antes de remover.

## Quadro de status

| #  | Tarefa                                              | Responsável       | Status              |
|----|-----------------------------------------------------|-------------------|---------------------|
| T1 | Criar `ValidacaoAnoService` e token `ANO_ATUAL`     | angular-frontend  | 🟢 Concluído        |
| T2 | Aplicar o serviço no `VencedoresPorAnoComponent`    | angular-frontend  | 🟢 Concluído        |
| T3 | Aplicar o serviço no `FiltroAnoComponent`           | angular-frontend  | 🟡 Em desenvolvimento |

Legenda: 🔴 Pendente · 🟡 Em desenvolvimento · 🟢 Concluído

---

## Tarefas

### T1 — Criar `ValidacaoAnoService` e token `ANO_ATUAL`
- **Status:** 🟢 Concluído
- **Responsável:** angular-frontend
- **Depende de:** —
- **Contexto:** hoje cada componente tem a própria regra de ano (vencedores: `min`/`max` 1900–2100 + inteiro; filtro: `isAnoValido` 1000–9999). Esta tarefa cria a fonte única dessas regras em `shared/`, sem mexer nos componentes ainda.
- **Arquivos envolvidos:**
  - `src/app/shared/services/validacao-ano/validacao-ano.service.ts` (novo)
  - `src/app/shared/services/validacao-ano/validacao-ano.service.spec.ts` (novo)
  - `src/app/shared/services/validacao-ano/validacao-ano.const.ts` (novo)
  - `src/app/shared/services/validacao-ano/ano-atual.token.ts` (novo)
  - `src/app/shared/services/validacao-ano/erro-validacao-ano.ts` (novo)
- **O que fazer:**
  1. Em `validacao-ano.const.ts`, criar `ANO_MINIMO = 1000` e `QUANTIDADE_DIGITOS_ANO = 4`, com JSDoc em português.
  2. Em `ano-atual.token.ts`, criar `export const ANO_ATUAL = new InjectionToken<number>('ANO_ATUAL', { providedIn: 'root', factory: () => new Date().getFullYear() });`.
  3. Em `erro-validacao-ano.ts`, criar `export interface ErroValidacaoAno { kind: 'anoInteiro' | 'anoMinimoDigitos' | 'anoMaximoDigitos' | 'anoForaIntervalo'; message: string; }`.
  4. Em `validacao-ano.service.ts`, criar `ValidacaoAnoService` com `@Service()` (de `@angular/core`, singleton em `root`):
     - `private readonly anoAtual = inject(ANO_ATUAL);`
     - `validar(ano: number | null): ErroValidacaoAno | undefined`: retorna `undefined` se `ano === null`. Caso contrário, aplica as regras na ordem **inteiro → mínimo de dígitos → máximo de dígitos → faixa (`ANO_MINIMO`..`anoAtual`)** e devolve só o primeiro erro, com as mensagens da tabela em "Premissas e decisões".
     - A contagem de dígitos usa `String(Math.abs(ano)).length`.
     - Um método privado por regra (funções curtas, SOLID). Siga a ordem de membros da skill `conventions-front-end`.
  5. Em `validacao-ano.service.spec.ts` (Jest, padrão dos demais specs, `describe(\`${ValidacaoAnoService.name}\`)`), fornecer `{ provide: ANO_ATUAL, useValue: 2026 }` e cobrir:
     - `null` → `undefined`;
     - `1990.5` → `anoInteiro`;
     - `199` e `0999` (valor `999`) → `anoMinimoDigitos`;
     - `19900` → `anoMaximoDigitos`;
     - `2027` e `-1999` → `anoForaIntervalo`, com a mensagem `Enter a year between 1000 and 2026.`;
     - `1000`, `1990` e `2026` → `undefined`;
     - um caso sem sobrescrever o token, que confirma que o limite é `new Date().getFullYear()`.
- **Critérios de aceite:**
  - [x] Os 5 arquivos existem nos caminhos acima e nenhum componente foi alterado.
  - [x] `validar` devolve só o primeiro erro, na ordem definida, com as mensagens exatas da tabela.
  - [x] O serviço é `@Service()` global e obtém o ano atual só pelo token `ANO_ATUAL`.
  - [x] `npm test` passa e o novo spec cobre todos os casos listados.
- **Como validar:** `npx jest src/app/shared/services/validacao-ano` e depois `npm test` (tudo verde). Revise o código conferindo nomes em português e a ordem dos membros.
- **Notas de execução:**
  - Criados os 5 arquivos em `src/app/shared/services/validacao-ano/`. Nenhum componente foi alterado.
  - `validar` encadeia 4 métodos privados (`validarInteiro`, `validarMinimoDigitos`, `validarMaximoDigitos`, `validarIntervalo`) com `??`, então só o primeiro erro é devolvido. A contagem de dígitos fica em `contarDigitos` (`String(Math.abs(ano)).length`).
  - As mensagens de dígitos usam `QUANTIDADE_DIGITOS_ANO` na interpolação. O texto final é idêntico ao da tabela.
  - Spec: 13 testes, cobrindo todos os casos listados, mais um teste da ordem das regras (`19.5` → `anoInteiro`, `99999` → `anoMaximoDigitos`).
  - Validação: `npx jest src/app/shared/services/validacao-ano` (13/13), `npm test` (24 suítes, 187 testes), `npx tsc --noEmit -p tsconfig.spec.json` e `ng build` sem erros, `prettier --check` ok.
  - Desvio: o projeto não tem `ng lint` configurado (não há target `lint` no `angular.json`), por isso o lint não foi executado.

### T2 — Aplicar o serviço no `VencedoresPorAnoComponent`
- **Status:** 🟢 Concluído
- **Responsável:** angular-frontend
- **Depende de:** T1
- **Contexto:** o painel "List movie winners by year" (`app-vencedores-por-ano`) hoje valida com `min`/`max` (1900–2100, mensagem do getter `mensagemIntervalo`) e com um `validate` de inteiro, e exibe a mensagem quando o campo está `touched()`. As regras passam a vir de `ValidacaoAnoService`, e a mensagem só aparece por blur (com valor), Enter ou submit, sumindo a cada nova digitação.
- **Arquivos envolvidos:**
  - `src/app/features/dashboard/paineis/vencedores-por-ano/vencedores-por-ano.component.ts`
  - `src/app/features/dashboard/paineis/vencedores-por-ano/vencedores-por-ano.component.html`
  - `src/app/features/dashboard/paineis/vencedores-por-ano/vencedores-por-ano.component.spec.ts`
  - `src/app/features/dashboard/paineis/vencedores-por-ano/vencedores-por-ano.const.ts` (remover, se ficar sem uso)
  - `src/app/acessibilidade.spec.ts`
- **O que fazer:**
  1. No componente, injetar `ValidacaoAnoService` (`private readonly validacaoAnoService = inject(ValidacaoAnoService);`).
  2. No schema do `form(...)`:
     - manter `required(caminho.ano, { message: 'Enter a year to search.' })`;
     - remover `min`, `max` e o `validate` de inteiro;
     - adicionar `validate(caminho.ano, ({ value }) => this.validacaoAnoService.validar(value()))`.
  3. Remover o getter `mensagemIntervalo` e os imports `min`, `max`, `ANO_MINIMO_BUSCA` e `ANO_MAXIMO_BUSCA`. Se `grep -rn "ANO_MINIMO_BUSCA\|ANO_MAXIMO_BUSCA" src` não achar outro uso, apagar `vencedores-por-ano.const.ts`.
  4. Controlar a visibilidade da mensagem:
     - `private readonly isValidacaoVisivel = signal(false);`
     - `exibirValidacaoSePreenchido(): void`: dá `set(true)` só se `this.formularioBusca.ano().value() !== null`. É usado no blur.
     - `exibirValidacao(): void`: dá `set(true)` sempre. É usado no submit, que já cobre o Enter dentro do `<form>`.
     - `ocultarValidacao(): void`: dá `set(false)`. É usado no `input`.
     - `mensagemValidacao = computed(() => this.isValidacaoVisivel() ? (this.formularioBusca.ano().errors()[0]?.message ?? null) : null);`, que deixa de usar `touched()`.
  5. No template:
     - no `<input>`, adicionar `(blur)="exibirValidacaoSePreenchido()"` e `(input)="ocultarValidacao()"`;
     - no `<form>`, adicionar `(submit)="exibirValidacao()"` (mantendo `[formRoot]`);
     - manter `aria-invalid` e `aria-describedby` ligados a `mensagemValidacao()`.
  6. Atualizar `vencedores-por-ano.component.spec.ts`, fornecendo `{ provide: ANO_ATUAL, useValue: 2026 }`:
     - substituir o `it.each` de validação pelos casos: vazio → `Enter a year to search.`; `999` → `The year must have at least 4 digits.`; `19900` → `The year must have at most 4 digits.`; `2200` → `Enter a year between 1000 and 2026.`; `1990.5` → `Enter a whole year, without decimals.`. Todos via submit, sem requisição HTTP (`httpTesting.expectNone`) e com `aria-invalid`/`aria-describedby` corretos;
     - novo: digitar `999` sem blur nem submit → nenhuma mensagem;
     - novo: digitar `999` e disparar `blur` → mensagem de mínimo de dígitos, sem requisição;
     - novo: campo vazio e `blur` → nenhuma mensagem;
     - substituir "Deve remover a validação quando o ano ficar válido" por: depois da mensagem exibida, digitar qualquer valor (ex.: `99`, ainda inválido) → a mensagem some e `aria-invalid`/`aria-describedby` são removidos;
     - novo: `1950` (válido na nova faixa) → busca normalmente;
     - manter os demais testes (busca, vazio, erro HTTP, nova busca) passando.
  7. Em `src/app/acessibilidade.spec.ts`, no cenário do vencedores, trocar `'1800'` por `'999'`. O teste deve continuar verificando que `.vencedores-por-ano__erro-validacao` aparece e que não há violações AXE.
- **Critérios de aceite:**
  - [x] Não existem mais `mensagemIntervalo`, `min`/`max` nem a validação de inteiro local no componente. As regras vêm de `ValidacaoAnoService`.
  - [x] A mensagem aparece só com blur (campo preenchido), Enter ou clique no botão de busca, e some ao digitar.
  - [x] Enter ou botão com o campo vazio exibe `Enter a year to search.` e não busca.
  - [x] Com valor inválido, nenhuma requisição é feita. Com valor válido (ex.: `1990`, `1950`), a busca funciona como antes.
  - [x] `aria-invalid` e `aria-describedby` só existem enquanto a mensagem está visível.
  - [x] `npm test` passa (incluindo `acessibilidade.spec.ts`).
- **Como validar:**
  - `npm test`.
  - `npm start`, abrir o Dashboard e testar no painel "List movie winners by year":
    1. Digitar `199`: nenhuma mensagem enquanto digita.
    2. Clicar fora: aparece "The year must have at least 4 digits.".
    3. Digitar mais um dígito: a mensagem some.
    4. Digitar `19900` e pressionar Enter: aparece "at most 4 digits".
    5. Digitar `2200` e clicar no botão de busca: aparece a mensagem de faixa com o ano atual.
    6. Limpar o campo e clicar fora: nada aparece.
    7. Com o campo vazio, clicar no botão: aparece "Enter a year to search.".
    8. Digitar `1990` e pressionar Enter: a tabela é carregada.
- **Notas de execução:**
  - `vencedores-por-ano.component.ts`:
    - o schema agora tem só `required` + `validate(caminho.ano, ({ value }) => this.validacaoAnoService.validar(value()))`;
    - removidos `min`, `max`, o `validate` de inteiro, o getter `mensagemIntervalo` e os imports das constantes;
    - novo sinal privado `isValidacaoVisivel` e três métodos públicos: `exibirValidacao` (submit), `exibirValidacaoSePreenchido` (blur) e `ocultarValidacao` (input);
    - `mensagemValidacao` depende de `isValidacaoVisivel`, e não mais de `touched()`.
  - `vencedores-por-ano.component.html`: `(submit)="exibirValidacao()"` no `<form>`, e `(blur)` e `(input)` no `<input>`. O ARIA continua ligado a `mensagemValidacao()`.
  - `vencedores-por-ano.const.ts` removido. O `grep` não encontrou outro uso de `ANO_MINIMO_BUSCA`/`ANO_MAXIMO_BUSCA`.
  - Spec:
    - `ANO_ATUAL` fixado em 2026;
    - o `it.each` de submit tem 5 casos (vazio, `999`, `19900`, `2200`, `1990.5`);
    - novos testes: sem mensagem durante a digitação, blur com valor, blur vazio, redigitação limpa a mensagem e `1950` válido busca;
    - o antigo "remover a validação quando o ano ficar válido" foi substituído pelo teste de redigitação.
  - `acessibilidade.spec.ts`: `1800` trocado por `999`.
  - Validação: `npm test` (24 suítes, 192 testes), `tsc --noEmit -p tsconfig.spec.json` e `ng build` sem erros, `prettier --check` ok.
  - Desvio: não há teste unitário específico de Enter no campo. No navegador, o Enter dispara o `submit` nativo do `<form>`, que o jsdom não simula. Os testes de submit cobrem esse caminho.
  - Fora do escopo (não feito): o projeto não tem `ng lint` configurado.

### T3 — Aplicar o serviço no `FiltroAnoComponent`
- **Status:** 🟡 Em desenvolvimento
- **Responsável:** angular-frontend
- **Depende de:** T1
- **Contexto:** o campo "Filter by year" (`app-filtro-ano`, no cabeçalho da coluna Year em `lista-filmes.component.html`) valida com `isAnoValido` (inteiro, 1000–9999) e mostra a mensagem `Enter a 4-digit year.` assim que o valor fica inválido. A regra passa a vir de `ValidacaoAnoService`, e a mensagem só aparece por blur ou Enter (com valor), sumindo a cada nova digitação. **A emissão de `anoAlteradoEmitter` não muda**: continua com debounce de 400 ms e só com valor válido. Campo vazio continua válido e emite `undefined`.
- **Arquivos envolvidos:**
  - `src/app/features/lista-filmes/filtro-ano/filtro-ano.component.ts`
  - `src/app/features/lista-filmes/filtro-ano/filtro-ano.component.html`
  - `src/app/features/lista-filmes/filtro-ano/filtro-ano.component.spec.ts`
  - `src/app/acessibilidade.spec.ts`
  - `src/app/features/lista-filmes/lista-filmes.component.spec.ts` (só conferir, ajustar se quebrar)
- **O que fazer:**
  1. Injetar `ValidacaoAnoService` no componente.
  2. Trocar o `validate` atual por `validate(caminho.ano, ({ value }) => this.validacaoAnoService.validar(value()))` e remover o método `isAnoValido` e a mensagem `Enter a 4-digit year.`. Atualizar o JSDoc do formulário.
  3. Controlar a visibilidade da mensagem:
     - `private readonly isValidacaoVisivel = signal(false);`
     - `exibirValidacaoSePreenchido(): void`: dá `set(true)` só se o valor não for `null`. É usado no blur e no Enter.
     - `ocultarValidacao(): void`: dá `set(false)`. É usado no `input`.
     - `mensagemValidacao = computed(() => this.isValidacaoVisivel() ? (this.formularioFiltro.ano().errors()[0]?.message ?? null) : null);`. Atualizar o comentário, que hoje diz "exibida assim que o valor digitado fica inválido".
  4. No template, no `<input>`, adicionar `(blur)="exibirValidacaoSePreenchido()"`, `(keydown.enter)="exibirValidacaoSePreenchido()"` e `(input)="ocultarValidacao()"`. Manter `aria-invalid` e `aria-describedby` ligados a `mensagemValidacao()`.
  5. Não alterar o pipe de `anoAlteradoEmitter` (o `filter` por `valid()` continua, agora com as regras do serviço).
  6. Atualizar `filtro-ano.component.spec.ts`, fornecendo `{ provide: ANO_ATUAL, useValue: 2026 }`:
     - novo: digitar `199` sem blur → nenhuma mensagem;
     - novo: digitar `199` e `blur` → `The year must have at least 4 digits.`, com `aria-invalid="true"` e `aria-describedby` apontando para a mensagem;
     - novo: digitar `19900` e `keydown` Enter → `The year must have at most 4 digits.`;
     - novo: digitar `2030` e `blur` → `Enter a year between 1000 and 2026.`;
     - novo: campo vazio e `blur` → nenhuma mensagem;
     - novo: depois da mensagem exibida, digitar de novo → a mensagem some e os atributos ARIA são removidos;
     - novo: `199`, `19900` e `2030` não emitem `anoAlteradoEmitter` após 400 ms;
     - manter os testes de emissão existentes passando.
  7. Em `src/app/acessibilidade.spec.ts`, no cenário "/lista com erro de validação no filtro por ano", depois de `digitar('app-filtro-ano input', '19')`, disparar `blur` no input (`dispatchEvent(new Event('blur'))` + `fixture.whenStable()`) antes de verificar `.filtro-ano__erro-validacao` e as violações AXE.
  8. Rodar `lista-filmes.component.spec.ts`. Os anos usados nos filtros devem continuar válidos na faixa 1000–ano atual; se algum teste usar um ano posterior ao atual, ajustar o valor.
- **Critérios de aceite:**
  - [x] `isAnoValido` e a mensagem `Enter a 4-digit year.` não existem mais. As regras vêm de `ValidacaoAnoService`.
  - [x] A mensagem aparece só com blur ou Enter, com o campo preenchido, e some ao digitar.
  - [x] A emissão do filtro continua igual: 400 ms após a digitação, só com valor válido, e `undefined` ao limpar um filtro aplicado.
  - [x] `aria-invalid` e `aria-describedby` só existem enquanto a mensagem está visível.
  - [x] `npm test` passa (incluindo `acessibilidade.spec.ts` e `lista-filmes.component.spec.ts`).
- **Como validar:**
  - `npm test`.
  - `npm start`, abrir "List" e testar o campo "Filter by year":
    1. Digitar `199`: nenhuma mensagem e a lista não filtra.
    2. Clicar fora: aparece "The year must have at least 4 digits.".
    3. Digitar mais um dígito (`1990`): a mensagem some e a lista filtra por 1990 após cerca de 400 ms.
    4. Digitar `19900` e pressionar Enter: aparece "at most 4 digits".
    5. Digitar `2030` e clicar fora: aparece a mensagem de faixa com o ano atual.
    6. Limpar o campo: a lista volta sem filtro e nenhuma mensagem aparece.
- **Notas de execução:**
  - `filtro-ano.component.ts`:
    - o `validate` agora delega para `this.validacaoAnoService.validar(value())`;
    - removidos `isAnoValido` e a mensagem `Enter a 4-digit year.`, e o JSDoc do formulário foi atualizado;
    - novo sinal privado `isValidacaoVisivel` e dois métodos públicos: `exibirValidacaoSePreenchido` (blur e Enter) e `ocultarValidacao` (input);
    - `mensagemValidacao` depende de `isValidacaoVisivel`, e o comentário foi atualizado;
    - o pipe de `anoAlteradoEmitter` não mudou.
  - `filtro-ano.component.html`: `(blur)`, `(keydown.enter)` e `(input)` no `<input>`. O ARIA continua ligado a `mensagemValidacao()`.
  - Spec:
    - `ANO_ATUAL` fixado em 2026;
    - o `it.each` antigo (mensagem na hora) virou: `199`, `19900`, `2030` e `1990.5` não emitem;
    - novos testes: sem mensagem durante a digitação; blur com `199`, `2030` e `1990.5` (mensagem + ARIA); Enter com `19900`; campo vazio com blur e com Enter não exibe nada; redigitação oculta a mensagem e remove o ARIA; blur depois de redigitar exibe de novo;
    - os testes de emissão existentes foram mantidos sem alteração.
  - `acessibilidade.spec.ts`: nenhuma alteração. O helper `digitar` já dispara `blur` depois do `input` (desde a T2), então o cenário do filtro com `19` já cobre o passo 7.
  - `lista-filmes.component.spec.ts`: nenhuma alteração. Os filtros usam `1990`, que continua válido.
  - Validação: `npm test` (24 suítes, 202 testes), `tsc --noEmit -p tsconfig.spec.json` e `ng build` sem erros, `prettier --check` ok, `grep` sem resíduos de `isAnoValido`/`4-digit year`.
  - Fora do escopo (não feito): o projeto não tem `ng lint` configurado.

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
