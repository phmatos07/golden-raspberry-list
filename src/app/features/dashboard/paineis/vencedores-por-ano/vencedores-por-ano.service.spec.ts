import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { FilmesApi } from '../../../../api/filmes.api';
import { Filme } from '../../../../model/filme';
import { VencedoresPorAnoService } from './vencedores-por-ano.service';

describe(`${VencedoresPorAnoService.name}`, () => {
  const VENCEDORES: Filme[] = [
    {
      id: 10,
      year: 1990,
      title: 'Ghosts Can’t Do It',
      studios: ['Triumph Releasing'],
      producers: ['Bo Derek'],
      winner: true,
    },
  ];

  let service: VencedoresPorAnoService;
  let filmesApi: { listarVencedoresPorAno: jest.Mock };

  const aguardar = (): Promise<void> => TestBed.inject(ApplicationRef).whenStable();

  beforeEach(() => {
    filmesApi = { listarVencedoresPorAno: jest.fn(() => of(VENCEDORES)) };

    TestBed.configureTestingModule({
      providers: [VencedoresPorAnoService, { provide: FilmesApi, useValue: filmesApi }],
    });

    service = TestBed.inject(VencedoresPorAnoService);
  });

  it(`${VencedoresPorAnoService.name}: Deve ser criado`, () => {
    expect(service).toBeTruthy();
  });

  it('Não deve chamar a API antes da primeira busca', async () => {
    await aguardar();

    expect(filmesApi.listarVencedoresPorAno).not.toHaveBeenCalled();
    expect(service.vencedores.status()).toBe('idle');
  });

  it(`Método ${VencedoresPorAnoService.prototype.buscar.name} deve carregar os vencedores do ano`, async () => {
    service.buscar(1990);
    await aguardar();

    expect(service.anoBuscado()).toBe(1990);
    expect(filmesApi.listarVencedoresPorAno).toHaveBeenCalledWith(1990);
    expect(service.vencedores.value()).toEqual(VENCEDORES);
  });

  it('Deve refazer a requisição ao buscar novamente o mesmo ano', async () => {
    service.buscar(1990);
    await aguardar();
    service.buscar(1990);
    await aguardar();

    expect(filmesApi.listarVencedoresPorAno).toHaveBeenCalledTimes(2);
  });
});
