# 008 — Ajuste dos seletores CSS dos componentes para BEM

| Campo        | Valor                                                               |
| ------------ | ------------------------------------------------------------------- |
| Data         | 2026-12-06                                                          |
| Executor     | Claude Code (Claude Opus 5.5), seguindo o agente `angular-frontend` |
| Status       | ✅ Concluído                                                        |
| Relacionados | log 007 (regra BEM), log 006 (T2)                                   |

## Solicitação

> @golden-raspberry-list/.claude/agents/angular-frontend.md
>
> Ajuste seletores SASS/CSS dos componentes já criados para o padrão BEM

## Contexto / análise

- Só dois componentes têm estilos: `App` (shell) e `MenuComponent`. O `DashboardComponent` e o `ListaFilmesComponent` não têm classes nem estilos.
- Bloco do `App`: `layout`, nome proposto no log 007. O seletor `app-root` daria o bloco `root`, que não descreve a função do shell. A classe é aplicada via `host: { class: 'layout' }`, e o grid continua no `:host` (exceção prevista na regra).
- Bloco do menu: `menu`, aplicado no `<nav>` raiz do template. O estado ativo virou o modificador `menu__link--ativo`, aplicado pelo `routerLinkActive`.
- `<app-menu class="layout__menu">` é um *mix* BEM: o shell posiciona o bloco `menu` sem estilizar o interior dele.
- O reset global de tags em `src/styles.scss` e o utilitário `.sr-only` são exceções previstas e não foram alterados.

## Ações executadas

1. `menu.component.ts`/`.scss`: classes `menu`, `menu__lista`, `menu__item`, `menu__link`, `menu__link--ativo`; SCSS com `&__`/`&--` e media query dentro do elemento.
2. `app.html`/`app.scss`/`app.ts`: classes `layout__link-pular`, `layout__cabecalho`, `layout__titulo`, `layout__menu`, `layout__conteudo` e `host: { class: 'layout' }`.
3. Specs atualizados para as novas classes, com um teste novo para a classe do bloco no host.
4. Notas da T2 no plano atualizadas.

## Arquivos alterados

| Arquivo | Tipo de alteração | Descrição |
| ------- | ----------------- | --------- |
| `src/app/layout/menu/menu.component.ts` | Alterado | Classes BEM no template |
| `src/app/layout/menu/menu.component.scss` | Alterado | SCSS no padrão BEM |
| `src/app/layout/menu/menu.component.spec.ts` | Alterado | Modificador `menu__link--ativo` |
| `src/app/app.ts` | Alterado | `host: { class: 'layout' }` |
| `src/app/app.html` | Alterado | Classes `layout__*` |
| `src/app/app.scss` | Alterado | SCSS no padrão BEM |
| `src/app/app.spec.ts` | Alterado | Seletor do skip link e teste da classe do bloco |
| `planos/2026-12-06-golden-raspberry-dashboard-lista-filmes.md` | Alterado | Nota do ajuste BEM na T2 |

## Comandos executados

```bash
npx jest
npm run build
```

## Validação

- Jest: 6 suítes e 22 testes passando.
- Build de produção sem erros: inicial com 249,90 kB e lazy chunks mantidos.

## Resultado

Os seletores do `App` e do `MenuComponent` seguem BEM, sem mudança visual esperada.

## Pendências / observações

- A T2 continua 🟡, aguardando a validação humana, que agora inclui este ajuste.
