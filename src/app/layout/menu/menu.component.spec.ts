import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { MenuComponent } from './menu.component';
import { ITENS_MENU } from './menu.const';

@Component({ template: '' })
class PaginaFalsaComponent {}

describe(`${MenuComponent.name}`, () => {
  let fixture: ComponentFixture<MenuComponent>;
  let router: Router;

  const consultarLinks = (): HTMLAnchorElement[] =>
    Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('a'));

  const consultarLink = (rotulo: string): HTMLAnchorElement =>
    consultarLinks().find((link) => link.textContent?.trim() === rotulo)!;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuComponent],
      providers: [
        provideRouter([
          { path: 'dashboard', component: PaginaFalsaComponent },
          { path: 'lista', component: PaginaFalsaComponent },
        ]),
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(MenuComponent);
    await fixture.whenStable();
  });

  it(`${MenuComponent.name}: Deve ser criado`, () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('Deve renderizar a navegação principal com rótulo acessível', () => {
    const nav = (fixture.nativeElement as HTMLElement).querySelector('nav');

    expect(nav?.getAttribute('aria-label')).toBe('Main menu');
  });

  it('Deve renderizar um link para cada item do menu, com texto e href corretos', () => {
    const links = consultarLinks();

    expect(links.map((link) => link.textContent?.trim())).toEqual(['Dashboard', 'List']);
    expect(links.map((link) => link.getAttribute('href'))).toEqual(
      ITENS_MENU.map((item) => item.rota),
    );
  });

  it('Deve destacar o link Dashboard quando a rota ativa for /dashboard', async () => {
    await router.navigateByUrl('/dashboard');
    await fixture.whenStable();

    const dashboard = consultarLink('Dashboard');
    const lista = consultarLink('List');

    expect(dashboard.classList).toContain('menu__link--ativo');
    expect(dashboard.getAttribute('aria-current')).toBe('page');
    expect(lista.classList).not.toContain('menu__link--ativo');
    expect(lista.hasAttribute('aria-current')).toBe(false);
  });

  it('Deve destacar o link List quando a rota ativa for /lista', async () => {
    await router.navigateByUrl('/lista');
    await fixture.whenStable();

    const dashboard = consultarLink('Dashboard');
    const lista = consultarLink('List');

    expect(lista.classList).toContain('menu__link--ativo');
    expect(lista.getAttribute('aria-current')).toBe('page');
    expect(dashboard.classList).not.toContain('menu__link--ativo');
    expect(dashboard.hasAttribute('aria-current')).toBe(false);
  });

  it('Deve navegar para a rota do item ao clicar no link', async () => {
    consultarLink('List').click();
    await fixture.whenStable();

    expect(router.url).toBe('/lista');
  });
});
