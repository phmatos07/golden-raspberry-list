import { Component, ElementRef, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuComponent } from './layout/menu/menu.component';

@Component({
  imports: [RouterOutlet, MenuComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  host: { class: 'layout' },
})
export class App {
  private readonly conteudo = viewChild.required<ElementRef<HTMLElement>>('conteudo');

  /**
   * @description Ação do link "Skip to content" (skip link), recurso de acessibilidade para quem navega por
   * teclado ou leitor de tela (WCAG 2.4.1 — Bypass Blocks).
   *
   * O link é o primeiro elemento focável da página e só fica visível ao receber foco. Ao ser
   * acionado, leva o foco direto ao `<main>`, para que o usuário não precise passar pelo
   * cabeçalho e por todos os itens do menu com Tab a cada navegação.
   *
   * Por que não basta o `href="#conteudo"`: com `<base href="/">` no `index.html`, o navegador
   * resolve a âncora como `/#conteudo` (e não `/lista#conteudo`), o que tiraria o usuário da
   * rota atual e o levaria de volta ao dashboard. Por isso a navegação padrão é cancelada e o
   * foco é movido manualmente. O `<main>` tem `tabindex="-1"` justamente para aceitar foco via
   * código. O `href` continua no template, porque sem ele o `<a>` não recebe foco pelo Tab nem é
   * anunciado como link.
   */
  pularParaConteudo(evento: Event): void {
    evento.preventDefault();
    this.conteudo().nativeElement.focus();
  }
}
