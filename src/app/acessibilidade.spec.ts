import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import axe from 'axe-core';
import { environment } from '../environments/environment';
import { App } from './app';
import { routes } from './app.routes';

const URL_FILMES = `${environment.apiBaseUrl}/movies`;

const FILME = {
  id: 1,
  year: 1980,
  title: "Can't Stop the Music",
  studios: ['Associated Film Distribution'],
  producers: ['Allan Carr'],
  winner: true,
};

/** Respostas de exemplo por endpoint, no formato da API real. */
const RESPOSTAS: Record<string, object> = {
  [`${URL_FILMES}/yearsWithMultipleWinners`]: { years: [{ year: 1986, winnerCount: 2 }] },
  [`${URL_FILMES}/studiosWithWinCount`]: { studios: [{ name: 'Columbia Pictures', winCount: 7 }] },
  [`${URL_FILMES}/maxMinWinIntervalForProducers`]: {
    min: [{ producer: 'Joel Silver', interval: 1, previousWin: 1990, followingWin: 1991 }],
    max: [{ producer: 'Matthew Vaughn', interval: 13, previousWin: 2002, followingWin: 2015 }],
  },
  [`${URL_FILMES}/winnersByYear`]: [FILME],
  [URL_FILMES]: {
    content: [FILME, { ...FILME, id: 2, title: 'Cruising', winner: false }],
    totalElements: 206,
    totalPages: 14,
    size: 15,
    number: 0,
    numberOfElements: 2,
    first: true,
    last: false,
    empty: false,
  },
};

/**
 * Verificação automática com o AXE (WCAG 2.x A/AA) das views renderizadas dentro do shell.
 * O jsdom não calcula layout nem cores, então a regra `color-contrast` fica desligada aqui; o
 * contraste das cores de `styles.scss` foi conferido à parte (notas da T2, T9 e T12 no plano).
 */
describe('Acessibilidade (AXE)', () => {
  let fixture: ComponentFixture<App>;
  let httpTesting: HttpTestingController;

  const responderPendentes = async (): Promise<void> => {
    for (let rodada = 0; rodada < 3; rodada++) {
      // O submit do formulário é assíncrono: a requisição só sai depois das microtasks.
      TestBed.tick();
      await Promise.resolve();
      TestBed.tick();
      httpTesting
        .match(() => true)
        .forEach((requisicao) => {
          requisicao.flush(RESPOSTAS[requisicao.request.url]);
        });
      await fixture.whenStable();
    }
  };

  const navegar = async (url: string): Promise<void> => {
    await TestBed.inject(Router).navigateByUrl(url);
    TestBed.tick();
    await responderPendentes();
  };

  const digitar = async (seletor: string, valor: string): Promise<void> => {
    const campo = (fixture.nativeElement as HTMLElement).querySelector(seletor) as HTMLInputElement;
    campo.value = valor;
    campo.dispatchEvent(new Event('input'));
    campo.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
  };

  const violacoes = async (): Promise<string[]> => {
    const resultado = await axe.run(fixture.nativeElement as HTMLElement, {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'],
      },
      rules: { 'color-contrast': { enabled: false } },
    });

    return resultado.violations.map(
      (violacao) =>
        `${violacao.id}: ${violacao.help} → ${violacao.nodes.map((no) => no.target.join(' ')).join(', ')}`,
    );
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(App);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('/dashboard não deve ter violações', async () => {
    await navegar('/dashboard');

    expect(await violacoes()).toEqual([]);
  });

  it('/dashboard com busca realizada e com erro de validação não deve ter violações', async () => {
    await navegar('/dashboard');
    await digitar('app-vencedores-por-ano input', '1980');
    (fixture.nativeElement as HTMLElement)
      .querySelector('app-vencedores-por-ano form')!
      .dispatchEvent(new Event('submit', { cancelable: true }));
    await responderPendentes();

    expect(await violacoes()).toEqual([]);

    await digitar('app-vencedores-por-ano input', '1800');
    (fixture.nativeElement as HTMLElement)
      .querySelector('app-vencedores-por-ano form')!
      .dispatchEvent(new Event('submit', { cancelable: true }));
    await fixture.whenStable();

    expect(
      (fixture.nativeElement as HTMLElement).querySelector('.vencedores-por-ano__erro-validacao'),
    ).not.toBeNull();
    expect(await violacoes()).toEqual([]);
  });

  it('/lista não deve ter violações', async () => {
    await navegar('/lista');

    expect(await violacoes()).toEqual([]);
  });

  it('/lista com erro de validação no filtro por ano não deve ter violações', async () => {
    await navegar('/lista');
    await digitar('app-filtro-ano input', '19');

    expect(
      (fixture.nativeElement as HTMLElement).querySelector('.filtro-ano__erro-validacao'),
    ).not.toBeNull();
    expect(await violacoes()).toEqual([]);
  });
});
