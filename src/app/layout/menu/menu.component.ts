import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ITENS_MENU } from './menu.const';

@Component({
  selector: 'app-menu',
  imports: [RouterLink, RouterLinkActive],
  styleUrl: './menu.component.scss',
  templateUrl: './menu.component.html',
})
export class MenuComponent {
  readonly itensMenu = ITENS_MENU;
}
