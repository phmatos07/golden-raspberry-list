import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Subject, of } from 'rxjs';
import { FilmesApi } from '../../api/filmes.api';
import { Filme } from '../../model/filme';
import { Pagina } from '../../model/pagina';
import { FiltroVencedorEnum } from './filtro-vencedor.enum';
import { ListaFilmesService } from './lista-filmes.service';

const criarPagina = (totalPages: number, number = 0): Pagina<Filme> => ({
  content: [{ id: 1, year: 1980, title: 'Filme', studios: [], producers: [], winner: true }],
  totalElements: totalPages * 15,
  totalPages,
  size: 15,
  number,
  numberOfElements: 1,
  first: number === 0,
  last: number === totalPages - 1,
  empty: false,
});

describe(`${ListaFilmesService.name}`, () => {
  let service: ListaFilmesService;
  let filmesApi: { listarFilmes: jest.Mock };

  const aguardar = (): Promise<void> => TestBed.inject(ApplicationRef).whenStable();

  beforeEach(() => {
    filmesApi = { listarFilmes: jest.fn(() => of(criarPagina(14))) };

    TestBed.configureTestingModule({
      providers: [ListaFilmesService, { provide: FilmesApi, useValue: filmesApi }],
    });

    service = TestBed.inject(ListaFilmesService);
  });

  it(`${ListaFilmesService.name}: Deve ser criado`, () => {
    expect(service).toBeTruthy();
  });

  it('Filtro inicial deve ser a primeira página com 15 itens, sem ano nem vencedor', async () => {
    await aguardar();

    expect(service.filtro()).toEqual({
      page: 0,
      size: 15,
      year: undefined,
      winner: undefined,
    });
    expect(filmesApi.listarFilmes).toHaveBeenCalledWith(service.filtro());
  });

  it('Deve derivar o total de páginas da resposta', async () => {
    expect(service.totalPaginas()).toBe(0);

    await aguardar();

    expect(service.totalPaginas()).toBe(14);
  });

  it(`Método ${ListaFilmesService.prototype.irParaPagina.name} deve atualizar a página do filtro e recarregar`, async () => {
    await aguardar();

    service.irParaPagina(2);
    await aguardar();

    expect(service.filtro().page).toBe(2);
    expect(filmesApi.listarFilmes).toHaveBeenLastCalledWith(expect.objectContaining({ page: 2 }));
  });

  it('Deve manter a página anterior exibida enquanto a próxima carrega', async () => {
    await aguardar();
    const anterior = service.paginaExibida();
    const proxima = new Subject<Pagina<Filme>>();
    filmesApi.listarFilmes.mockReturnValueOnce(proxima);

    service.irParaPagina(1);
    TestBed.tick();

    expect(service.filmes.isLoading()).toBe(true);
    expect(service.paginaExibida()).toBe(anterior);
    expect(service.totalPaginas()).toBe(14);

    proxima.next(criarPagina(14, 1));
    proxima.complete();
    await aguardar();

    expect(service.paginaExibida()?.number).toBe(1);
  });

  it('Deve limpar a página exibida quando a requisição falhar', async () => {
    await aguardar();
    const falha = new Subject<Pagina<Filme>>();
    filmesApi.listarFilmes.mockReturnValueOnce(falha);

    service.irParaPagina(1);
    TestBed.tick();
    falha.error(new Error('falha'));
    await aguardar();

    expect(service.paginaExibida()).toBeUndefined();
    expect(service.totalPaginas()).toBe(0);
  });

  describe(`Método ${ListaFilmesService.prototype.filtrarPorAno.name}`, () => {
    it('Deve aplicar o ano e voltar para a primeira página', () => {
      service.irParaPagina(5);

      service.filtrarPorAno(1990);

      expect(service.filtro()).toEqual(expect.objectContaining({ page: 0, year: 1990 }));
    });

    it('Deve remover o ano do filtro ao receber undefined', () => {
      service.filtrarPorAno(1990);

      service.filtrarPorAno(undefined);

      expect(service.filtro().year).toBeUndefined();
    });
  });

  describe(`Método ${ListaFilmesService.prototype.filtrarPorVencedor.name}`, () => {
    it('Deve aplicar o vencedor e voltar para a primeira página', () => {
      service.irParaPagina(5);

      service.filtrarPorVencedor(FiltroVencedorEnum.SIM);

      expect(service.filtro()).toEqual(expect.objectContaining({ page: 0, winner: true }));
    });

    it('Deve combinar com o filtro por ano', () => {
      service.filtrarPorAno(1990);
      service.filtrarPorVencedor(FiltroVencedorEnum.NAO);

      expect(service.filtro()).toEqual({ page: 0, size: 15, year: 1990, winner: false });
    });
  });

  describe(`Método ${ListaFilmesService.prototype.converterFiltroVencedor.name}`, () => {
    it.each([
      [FiltroVencedorEnum.TODOS, undefined],
      [FiltroVencedorEnum.SIM, true],
      [FiltroVencedorEnum.NAO, false],
    ])('Deve converter %s em %p', (filtro, esperado) => {
      expect(service.converterFiltroVencedor(filtro)).toBe(esperado);
    });
  });
});
