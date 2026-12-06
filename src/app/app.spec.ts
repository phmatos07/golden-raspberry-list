import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe(`${App.name}`, () => {
  let fixture: ComponentFixture<App>;
  let elemento: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    elemento = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it(`${App.name}: Deve ser criado`, () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('Deve aplicar a classe do bloco BEM "layout" no elemento hospedeiro', () => {
    expect(elemento.classList).toContain('layout');
  });

  it('Deve renderizar o cabeçalho com o texto "Frontend Angular Test"', () => {
    expect(elemento.querySelector('header')?.textContent?.trim()).toBe('Frontend Angular Test');
  });

  it('Deve renderizar o menu de navegação', () => {
    expect(elemento.querySelector('app-menu')).not.toBeNull();
  });

  it('Deve renderizar o conteúdo principal com o router-outlet', () => {
    const main = elemento.querySelector('main#conteudo');

    expect(main).not.toBeNull();
    expect(main?.querySelector('router-outlet')).not.toBeNull();
  });

  it(`Método ${App.prototype.pularParaConteudo.name} deve mover o foco para o conteúdo sem navegar`, () => {
    const linkPular = elemento.querySelector<HTMLAnchorElement>('.layout__link-pular')!;
    const main = elemento.querySelector<HTMLElement>('main#conteudo')!;
    const evento = new MouseEvent('click', { cancelable: true });

    linkPular.dispatchEvent(evento);

    expect(evento.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(main);
  });
});
