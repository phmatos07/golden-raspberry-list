import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PainelComponent } from './painel.component';

@Component({
  imports: [PainelComponent],
  template: `
    <app-painel titulo="Top 3 studios with winners">
      <p class="conteudo-projetado">Conteúdo do painel</p>
    </app-painel>
    <app-painel titulo="Segundo painel" />
  `,
})
class HostTesteComponent {}

describe(`${PainelComponent.name}`, () => {
  let fixture: ComponentFixture<HostTesteComponent>;
  let elemento: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostTesteComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HostTesteComponent);
    elemento = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it(`${PainelComponent.name}: Deve ser criado`, () => {
    expect(elemento.querySelectorAll('app-painel')).toHaveLength(2);
  });

  it('Deve renderizar o título em um h2', () => {
    const titulo = elemento.querySelector('h2');

    expect(titulo?.textContent?.trim()).toBe('Top 3 studios with winners');
  });

  it('Deve projetar o conteúdo no corpo do painel', () => {
    const projetado = elemento.querySelector('.painel__corpo .conteudo-projetado');

    expect(projetado?.textContent).toBe('Conteúdo do painel');
  });

  it('Deve associar a section ao título via aria-labelledby', () => {
    const secao = elemento.querySelector('section')!;
    const titulo = elemento.querySelector('h2')!;

    expect(titulo.id).not.toBe('');
    expect(secao.getAttribute('aria-labelledby')).toBe(titulo.id);
  });

  it('Deve gerar ids de título únicos para cada instância', () => {
    const ids = Array.from(elemento.querySelectorAll('h2')).map((titulo) => titulo.id);

    expect(new Set(ids).size).toBe(2);
  });
});
