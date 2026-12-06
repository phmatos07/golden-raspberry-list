import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { FilmesApi } from '../../api/filmes.api';
import { DashboardComponent } from './dashboard.component';

describe(`${DashboardComponent.name}`, () => {
  let fixture: ComponentFixture<DashboardComponent>;
  let elemento: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [
        {
          provide: FilmesApi,
          useValue: {
            listarAnosComMultiplosVencedores: jest.fn(() => of([])),
            listarEstudiosComVitorias: jest.fn(() => of([])),
            buscarIntervaloPremiosProdutores: jest.fn(() => of({ min: [], max: [] })),
            listarVencedoresPorAno: jest.fn(() => of([])),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    elemento = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it(`${DashboardComponent.name}: Deve ser criado`, () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('Deve ter o título "Dashboard" visível apenas para leitores de tela', () => {
    const titulo = elemento.querySelector('h1');

    expect(titulo?.textContent?.trim()).toBe('Dashboard');
    expect(titulo?.classList).toContain('sr-only');
  });

  it('Deve aplicar a classe do bloco BEM "dashboard" no elemento hospedeiro', () => {
    expect(elemento.classList).toContain('dashboard');
  });

  it('Deve conter o painel de anos com múltiplos vencedores na grade', () => {
    expect(
      elemento.querySelector('.dashboard__grade > app-anos-multiplos-vencedores'),
    ).not.toBeNull();
  });

  it('Deve conter o painel de top 3 estúdios na segunda posição da grade', () => {
    const paineis = Array.from(elemento.querySelectorAll('.dashboard__grade > *'));

    expect(paineis[1]?.tagName.toLowerCase()).toBe('app-top-estudios');
  });

  it('Deve conter o painel de intervalo entre vitórias de produtores na terceira posição da grade', () => {
    const paineis = Array.from(elemento.querySelectorAll('.dashboard__grade > *'));

    expect(paineis[2]?.tagName.toLowerCase()).toBe('app-intervalo-produtores');
  });

  it('Deve conter o painel de vencedores por ano na quarta posição da grade', () => {
    const paineis = Array.from(elemento.querySelectorAll('.dashboard__grade > *'));

    expect(paineis).toHaveLength(4);
    expect(paineis[3]?.tagName.toLowerCase()).toBe('app-vencedores-por-ano');
  });
});
