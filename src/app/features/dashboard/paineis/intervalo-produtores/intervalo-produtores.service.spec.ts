import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { FilmesApi } from '../../../../api/filmes.api';
import { RespostaIntervaloProdutores } from '../../../../model/resposta-intervalo-produtores';
import { IntervaloProdutoresService } from './intervalo-produtores.service';

describe(`${IntervaloProdutoresService.name}`, () => {
  const INTERVALOS: RespostaIntervaloProdutores = {
    min: [{ producer: 'Joel Silver', interval: 1, previousWin: 1990, followingWin: 1991 }],
    max: [{ producer: 'Matthew Vaughn', interval: 13, previousWin: 2002, followingWin: 2015 }],
  };

  let service: IntervaloProdutoresService;
  let filmesApi: { buscarIntervaloPremiosProdutores: jest.Mock };

  beforeEach(() => {
    filmesApi = { buscarIntervaloPremiosProdutores: jest.fn(() => of(INTERVALOS)) };

    TestBed.configureTestingModule({
      providers: [IntervaloProdutoresService, { provide: FilmesApi, useValue: filmesApi }],
    });

    service = TestBed.inject(IntervaloProdutoresService);
  });

  it(`${IntervaloProdutoresService.name}: Deve ser criado`, () => {
    expect(service).toBeTruthy();
  });

  it(`Deve carregar os intervalos via ${FilmesApi.name}.buscarIntervaloPremiosProdutores`, async () => {
    await TestBed.inject(ApplicationRef).whenStable();

    expect(filmesApi.buscarIntervaloPremiosProdutores).toHaveBeenCalledTimes(1);
    expect(service.intervalos.value()).toEqual(INTERVALOS);
  });
});
