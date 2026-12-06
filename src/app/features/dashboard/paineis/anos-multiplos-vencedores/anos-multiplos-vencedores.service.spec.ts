import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { FilmesApi } from '../../../../api/filmes.api';
import { AnoComVencedores } from '../../../../model/ano-com-vencedores';
import { AnosMultiplosVencedoresService } from './anos-multiplos-vencedores.service';

describe(`${AnosMultiplosVencedoresService.name}`, () => {
  const ANOS: AnoComVencedores[] = [
    { year: 1986, winnerCount: 2 },
    { year: 1990, winnerCount: 2 },
  ];

  let service: AnosMultiplosVencedoresService;
  let filmesApi: { listarAnosComMultiplosVencedores: jest.Mock };

  beforeEach(() => {
    filmesApi = { listarAnosComMultiplosVencedores: jest.fn(() => of(ANOS)) };

    TestBed.configureTestingModule({
      providers: [AnosMultiplosVencedoresService, { provide: FilmesApi, useValue: filmesApi }],
    });

    service = TestBed.inject(AnosMultiplosVencedoresService);
  });

  it(`${AnosMultiplosVencedoresService.name}: Deve ser criado`, () => {
    expect(service).toBeTruthy();
  });

  it(`Deve carregar os anos via ${FilmesApi.name}.listarAnosComMultiplosVencedores`, async () => {
    await TestBed.inject(ApplicationRef).whenStable();

    expect(filmesApi.listarAnosComMultiplosVencedores).toHaveBeenCalledTimes(1);
    expect(service.anos.value()).toEqual(ANOS);
  });
});
