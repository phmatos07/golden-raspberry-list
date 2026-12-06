import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { FilmesApi } from '../../../../api/filmes.api';
import { EstudioComVitorias } from '../../../../model/estudio-com-vitorias';
import { TopEstudiosService } from './top-estudios.service';

describe(`${TopEstudiosService.name}`, () => {
  const ESTUDIOS_DESORDENADOS: EstudioComVitorias[] = [
    { name: 'United Artists', winCount: 4 },
    { name: 'Columbia Pictures', winCount: 6 },
    { name: 'Universal Studios', winCount: 2 },
    { name: 'Warner Bros.', winCount: 5 },
    { name: 'Paramount Pictures', winCount: 6 },
  ];

  let service: TopEstudiosService;
  let filmesApi: { listarEstudiosComVitorias: jest.Mock };

  beforeEach(() => {
    filmesApi = { listarEstudiosComVitorias: jest.fn(() => of(ESTUDIOS_DESORDENADOS)) };

    TestBed.configureTestingModule({
      providers: [TopEstudiosService, { provide: FilmesApi, useValue: filmesApi }],
    });

    service = TestBed.inject(TopEstudiosService);
  });

  it(`${TopEstudiosService.name}: Deve ser criado`, () => {
    expect(service).toBeTruthy();
  });

  describe(`Método ${TopEstudiosService.prototype.selecionarTopEstudios.name}`, () => {
    it('Deve retornar os 3 estúdios com mais vitórias, em ordem decrescente', () => {
      expect(service.selecionarTopEstudios(ESTUDIOS_DESORDENADOS)).toEqual([
        { name: 'Columbia Pictures', winCount: 6 },
        { name: 'Paramount Pictures', winCount: 6 },
        { name: 'Warner Bros.', winCount: 5 },
      ]);
    });

    it('Deve manter a ordem original da API entre estúdios empatados', () => {
      const empatados: EstudioComVitorias[] = [
        { name: 'B', winCount: 3 },
        { name: 'A', winCount: 3 },
        { name: 'C', winCount: 3 },
        { name: 'D', winCount: 3 },
      ];

      expect(service.selecionarTopEstudios(empatados).map((estudio) => estudio.name)).toEqual([
        'B',
        'A',
        'C',
      ]);
    });

    it('Deve retornar todos os estúdios, ordenados, quando houver menos de 3', () => {
      const poucos: EstudioComVitorias[] = [
        { name: 'Warner Bros.', winCount: 5 },
        { name: 'Columbia Pictures', winCount: 6 },
      ];

      expect(service.selecionarTopEstudios(poucos)).toEqual([
        { name: 'Columbia Pictures', winCount: 6 },
        { name: 'Warner Bros.', winCount: 5 },
      ]);
    });

    it('Deve retornar lista vazia quando não houver estúdios', () => {
      expect(service.selecionarTopEstudios([])).toEqual([]);
    });

    it('Não deve mutar a lista recebida', () => {
      const entrada = [...ESTUDIOS_DESORDENADOS];

      service.selecionarTopEstudios(entrada);

      expect(entrada).toEqual(ESTUDIOS_DESORDENADOS);
    });
  });

  it(`Deve carregar os estúdios via ${FilmesApi.name}.listarEstudiosComVitorias e manter só o top 3`, async () => {
    await TestBed.inject(ApplicationRef).whenStable();

    expect(filmesApi.listarEstudiosComVitorias).toHaveBeenCalledTimes(1);
    expect(service.estudios.value()?.map((estudio) => estudio.name)).toEqual([
      'Columbia Pictures',
      'Paramount Pictures',
      'Warner Bros.',
    ]);
  });
});
