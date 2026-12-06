import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  TestRequest,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { Filme } from '../../model/filme';
import { Pagina } from '../../model/pagina';
import { MENSAGEM_ERRO_PADRAO } from '../../shared/components/estado-requisicao/estado-requisicao.const';
import { ListaFilmesComponent } from './lista-filmes.component';

const URL_FILMES = `${environment.apiBaseUrl}/movies`;

const criarFilmes = (quantidade: number, inicio = 1): Filme[] =>
  Array.from({ length: quantidade }, (_, indice) => ({
    id: inicio + indice,
    year: 1980,
    title: `Movie ${inicio + indice}`,
    studios: [],
    producers: [],
    winner: indice === 0,
  }));

const criarPagina = (content: Filme[], number = 0, totalPages = 14): Pagina<Filme> => ({
  content,
  totalElements: totalPages * 15,
  totalPages,
  size: 15,
  number,
  numberOfElements: content.length,
  first: number === 0,
  last: number === totalPages - 1,
  empty: content.length === 0,
});

describe(`${ListaFilmesComponent.name}`, () => {
  let fixture: ComponentFixture<ListaFilmesComponent>;
  let httpTesting: HttpTestingController;

  const elemento = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const linhas = (): (string | undefined)[][] =>
    Array.from(elemento().querySelectorAll('tbody tr')).map((linha) =>
      Array.from(linha.querySelectorAll('td')).map((celula) => celula.textContent?.trim()),
    );
  const estado = (): HTMLElement | null => elemento().querySelector('.estado-requisicao');
  const parametros = (requisicao: TestRequest): Record<string, string | null> =>
    Object.fromEntries(
      requisicao.request.params
        .keys()
        .map((chave) => [chave, requisicao.request.params.get(chave)]),
    );

  /** Única requisição pendente para `/movies`, com quaisquer parâmetros. */
  const requisicaoPendente = (): TestRequest =>
    httpTesting.expectOne((requisicao) => requisicao.url === URL_FILMES);

  const responder = async (pagina: Pagina<Filme>): Promise<void> => {
    requisicaoPendente().flush(pagina);
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaFilmesComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
  });

  /**
   * Cria o componente (o que dispara a primeira requisição). Fica fora do `beforeEach` porque os
   * testes de filtro precisam ligar os timers falsos antes: o `debounceTime` reaproveita o timer
   * agendado na criação, e um timer real não avança com `jest.advanceTimersByTime`.
   */
  const criarComponente = (): void => {
    fixture = TestBed.createComponent(ListaFilmesComponent);
    TestBed.tick();
  };

  afterEach(() => {
    httpTesting.verify();
  });

  it(`${ListaFilmesComponent.name}: Deve ser criado`, async () => {
    criarComponente();

    expect(fixture.componentInstance).toBeTruthy();
    await responder(criarPagina(criarFilmes(15)));
  });

  describe('Tabela paginada (T10)', () => {
    beforeEach(() => {
      criarComponente();
    });

    it('Deve exibir o título "List movies" como único h1', async () => {
      const titulos = elemento().querySelectorAll('h1');

      expect(titulos).toHaveLength(1);
      expect(titulos[0].textContent?.trim()).toBe('List movies');
      await responder(criarPagina(criarFilmes(15)));
    });

    it('Deve ter cabeçalho de duas linhas com ID/Year/Title/Winner?', async () => {
      const [primeiraLinha, segundaLinha] = Array.from(elemento().querySelectorAll('thead tr'));
      const cabecalhos = Array.from(primeiraLinha.querySelectorAll('th'));

      expect(cabecalhos.map((th) => th.textContent?.trim())).toEqual([
        'ID',
        'Year',
        'Title',
        'Winner?',
      ]);
      expect(cabecalhos.every((th) => th.getAttribute('scope') === 'col')).toBe(true);
      expect(cabecalhos[0].getAttribute('rowspan')).toBe('2');
      expect(cabecalhos[2].getAttribute('rowspan')).toBe('2');
      expect(segundaLinha.children).toHaveLength(2);
      expect(elemento().querySelector('caption')).not.toBeNull();
      await responder(criarPagina(criarFilmes(15)));
    });

    it('Deve envolver a tabela numa região rolável acessível por teclado', async () => {
      const rolagem = elemento().querySelector('.rolagem-horizontal');

      expect(rolagem?.querySelector(':scope > table')).not.toBeNull();
      expect(rolagem?.getAttribute('tabindex')).toBe('0');
      expect(rolagem?.getAttribute('role')).toBe('region');
      expect(rolagem?.getAttribute('aria-label')).toBe('Movies table');
      await responder(criarPagina(criarFilmes(15)));
    });

    it('Primeira requisição deve pedir page=0 e size=15, sem year nem winner', async () => {
      const requisicao = requisicaoPendente();

      expect(parametros(requisicao)).toEqual({ page: '0', size: '15' });
      requisicao.flush(criarPagina(criarFilmes(15)));
      await fixture.whenStable();
    });

    it('Deve exibir "Loading..." enquanto aguarda a primeira página', async () => {
      expect(estado()?.textContent?.trim()).toBe('Loading...');
      await responder(criarPagina(criarFilmes(15)));
    });

    it('Deve renderizar 15 linhas com Winner? como "Yes"/"No"', async () => {
      await responder(criarPagina(criarFilmes(15)));

      expect(linhas()).toHaveLength(15);
      expect(linhas()[0]).toEqual(['1', '1980', 'Movie 1', 'Yes']);
      expect(linhas()[1]).toEqual(['2', '1980', 'Movie 2', 'No']);
      expect(estado()).toBeNull();
    });

    it('Deve renderizar a paginação no rodapé da tabela', async () => {
      await responder(criarPagina(criarFilmes(15)));

      const paginacao = elemento().querySelector('app-paginacao');

      const rolagem = paginacao?.previousElementSibling;

      expect(rolagem?.classList).toContain('rolagem-horizontal');
      expect(rolagem?.querySelector(':scope > table')).not.toBeNull();
      expect(paginacao?.querySelector('[aria-current="page"]')?.textContent?.trim()).toBe('1');
    });

    it('Clicar na página 2 deve pedir page=1 e manter as linhas atuais até a resposta', async () => {
      await responder(criarPagina(criarFilmes(15)));

      (elemento().querySelector('button[aria-label="Page 2"]') as HTMLButtonElement).click();
      TestBed.tick();
      const requisicao = requisicaoPendente();

      expect(parametros(requisicao)).toEqual({ page: '1', size: '15' });
      expect(linhas()).toHaveLength(15);
      expect(linhas()[0][0]).toBe('1');

      requisicao.flush(criarPagina(criarFilmes(15, 16), 1));
      await fixture.whenStable();

      expect(linhas()[0][0]).toBe('16');
      expect(
        elemento().querySelector('app-paginacao [aria-current="page"]')?.textContent?.trim(),
      ).toBe('2');
    });

    it('Deve exibir o erro quando a requisição falhar', async () => {
      requisicaoPendente().flush(null, { status: 500, statusText: 'Internal Server Error' });
      await fixture.whenStable();

      expect(estado()?.getAttribute('role')).toBe('alert');
      expect(estado()?.textContent?.trim()).toBe(MENSAGEM_ERRO_PADRAO);
      expect(linhas()).toHaveLength(0);
    });

    it('Deve exibir "No movies found" e nenhuma paginação quando não houver filmes', async () => {
      await responder(criarPagina([], 0, 0));

      expect(estado()?.textContent?.trim()).toBe('No movies found');
      expect(elemento().querySelector('app-paginacao nav')).toBeNull();
    });
  });

  describe('Filtros no cabeçalho (T11)', () => {
    const selectVencedor = (): HTMLSelectElement =>
      elemento().querySelector('app-filtro-vencedor select') as HTMLSelectElement;

    const escolherVencedor = (valor: string): void => {
      selectVencedor().value = valor;
      selectVencedor().dispatchEvent(new Event('change'));
      TestBed.tick();
    };

    const filtrarAno = (valor: string): void => {
      const campo = elemento().querySelector('app-filtro-ano input') as HTMLInputElement;
      campo.value = valor;
      campo.dispatchEvent(new Event('input'));
      TestBed.tick();
      jest.advanceTimersByTime(400);
      TestBed.tick();
    };

    beforeEach(() => {
      jest.useFakeTimers();
      criarComponente();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    /** Com timers falsos o `whenStable` não conclui; o avanço assíncrono também roda as microtasks. */
    const responderComTimersFalsos = async (pagina: Pagina<Filme>): Promise<void> => {
      requisicaoPendente().flush(pagina);
      await jest.advanceTimersByTimeAsync(0);
      TestBed.tick();
    };

    it('Deve renderizar os filtros na segunda linha do thead, sob Year e Winner?', async () => {
      const segundaLinha = elemento().querySelectorAll('thead tr')[1];
      const [celulaAno, celulaVencedor] = Array.from(segundaLinha.children);

      expect(celulaAno.querySelector('app-filtro-ano input')).not.toBeNull();
      expect(celulaVencedor.querySelector('app-filtro-vencedor select')).not.toBeNull();
      await responderComTimersFalsos(criarPagina(criarFilmes(15)));
    });

    it('Filtro por vencedor "Yes" deve pedir winner=true e page=0', async () => {
      await responderComTimersFalsos(criarPagina(criarFilmes(15)));
      (elemento().querySelector('button[aria-label="Page 3"]') as HTMLButtonElement).click();
      TestBed.tick();
      await responderComTimersFalsos(criarPagina(criarFilmes(15, 31), 2));

      escolherVencedor('sim');

      expect(parametros(requisicaoPendente())).toEqual({ page: '0', size: '15', winner: 'true' });
    });

    it('Filtro por vencedor "No" deve pedir winner=false', async () => {
      await responderComTimersFalsos(criarPagina(criarFilmes(15)));

      escolherVencedor('nao');

      expect(parametros(requisicaoPendente())).toEqual({ page: '0', size: '15', winner: 'false' });
    });

    it('Voltar para "Yes/No" deve omitir o parâmetro winner', async () => {
      await responderComTimersFalsos(criarPagina(criarFilmes(15)));
      escolherVencedor('sim');
      await responderComTimersFalsos(criarPagina(criarFilmes(10)));

      escolherVencedor('todos');

      expect(parametros(requisicaoPendente())).toEqual({ page: '0', size: '15' });
    });

    it('Filtro por ano deve pedir year e page=0 após o debounce', async () => {
      await responderComTimersFalsos(criarPagina(criarFilmes(15)));

      filtrarAno('1990');

      expect(parametros(requisicaoPendente())).toEqual({ page: '0', size: '15', year: '1990' });
    });

    it('Ano e vencedor combinados devem ir juntos na requisição', async () => {
      await responderComTimersFalsos(criarPagina(criarFilmes(15)));
      filtrarAno('1990');
      await responderComTimersFalsos(criarPagina(criarFilmes(10), 0, 1));

      escolherVencedor('sim');

      expect(parametros(requisicaoPendente())).toEqual({
        page: '0',
        size: '15',
        year: '1990',
        winner: 'true',
      });
    });
  });
});
