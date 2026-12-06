import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { AnoComVencedores } from '../model/ano-com-vencedores';
import { ErroApi } from '../model/erro-api';
import { EstudioComVitorias } from '../model/estudio-com-vitorias';
import { Filme } from '../model/filme';
import { Pagina } from '../model/pagina';
import { RespostaIntervaloProdutores } from '../model/resposta-intervalo-produtores';
import { FilmesApi } from './filmes.api';

const URL_FILMES = `${environment.apiBaseUrl}/movies`;

const FILME: Filme = {
  id: 56,
  year: 1990,
  title: 'The Adventures of Ford Fairlane',
  studios: ['20th Century Fox'],
  producers: ['Joel Silver', 'Steven Perry'],
  winner: true,
};

const PAGINA: Pagina<Filme> = {
  content: [FILME],
  totalElements: 1,
  totalPages: 1,
  size: 15,
  number: 0,
  numberOfElements: 1,
  first: true,
  last: true,
  empty: false,
};

describe(`${FilmesApi.name}`, () => {
  let api: FilmesApi;
  let httpTesting: HttpTestingController;

  const configurar = (): void => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    api = TestBed.inject(FilmesApi);
    httpTesting = TestBed.inject(HttpTestingController);
  };

  afterEach(() => {
    httpTesting.verify();
  });

  describe('endpoints', () => {
    beforeEach(() => configurar());

    it(`${FilmesApi.name}: Deve ser criado`, () => {
      expect(api).toBeTruthy();
    });

    describe(`Método ${FilmesApi.prototype.listarFilmes.name}`, () => {
      it('Deve enviar apenas page e size quando year e winner não forem informados', async () => {
        const resposta = firstValueFrom(api.listarFilmes({ page: 2, size: 15 }));

        const requisicao = httpTesting.expectOne((req) => req.url === URL_FILMES);
        expect(requisicao.request.method).toBe('GET');
        expect(requisicao.request.params.get('page')).toBe('2');
        expect(requisicao.request.params.get('size')).toBe('15');
        expect(requisicao.request.params.has('year')).toBe(false);
        expect(requisicao.request.params.has('winner')).toBe(false);

        requisicao.flush(PAGINA);
        expect(await resposta).toEqual(PAGINA);
      });

      it('Deve enviar year e winner=true quando informados', async () => {
        const resposta = firstValueFrom(
          api.listarFilmes({ page: 0, size: 15, year: 1990, winner: true }),
        );

        const requisicao = httpTesting.expectOne((req) => req.url === URL_FILMES);
        expect(requisicao.request.urlWithParams).toBe(
          `${URL_FILMES}?page=0&size=15&year=1990&winner=true`,
        );

        requisicao.flush(PAGINA);
        expect(await resposta).toEqual(PAGINA);
      });

      it('Deve enviar winner=false quando o filtro for false', () => {
        firstValueFrom(api.listarFilmes({ page: 0, size: 15, winner: false }));

        const requisicao = httpTesting.expectOne((req) => req.url === URL_FILMES);
        expect(requisicao.request.params.get('winner')).toBe('false');
        expect(requisicao.request.params.has('year')).toBe(false);

        requisicao.flush(PAGINA);
      });
    });

    describe(`Método ${FilmesApi.prototype.listarAnosComMultiplosVencedores.name}`, () => {
      it('Deve consultar o endpoint e devolver a lista desembrulhada de years', async () => {
        const anos: AnoComVencedores[] = [
          { year: 1986, winnerCount: 2 },
          { year: 1990, winnerCount: 2 },
        ];
        const resposta = firstValueFrom(api.listarAnosComMultiplosVencedores());

        const requisicao = httpTesting.expectOne(`${URL_FILMES}/yearsWithMultipleWinners`);
        expect(requisicao.request.method).toBe('GET');
        requisicao.flush({ years: anos });

        expect(await resposta).toEqual(anos);
      });
    });

    describe(`Método ${FilmesApi.prototype.listarEstudiosComVitorias.name}`, () => {
      it('Deve consultar o endpoint e devolver a lista desembrulhada de studios', async () => {
        const estudios: EstudioComVitorias[] = [
          { name: 'Columbia Pictures', winCount: 7 },
          { name: 'Paramount Pictures', winCount: 6 },
        ];
        const resposta = firstValueFrom(api.listarEstudiosComVitorias());

        const requisicao = httpTesting.expectOne(`${URL_FILMES}/studiosWithWinCount`);
        expect(requisicao.request.method).toBe('GET');
        requisicao.flush({ studios: estudios });

        expect(await resposta).toEqual(estudios);
      });
    });

    describe(`Método ${FilmesApi.prototype.buscarIntervaloPremiosProdutores.name}`, () => {
      it('Deve consultar o endpoint e devolver apenas min e max', async () => {
        const intervalos: RespostaIntervaloProdutores = {
          min: [{ producer: 'Joel Silver', interval: 1, previousWin: 1990, followingWin: 1991 }],
          max: [
            { producer: 'Matthew Vaughn', interval: 13, previousWin: 2002, followingWin: 2015 },
          ],
        };
        const resposta = firstValueFrom(api.buscarIntervaloPremiosProdutores());

        const requisicao = httpTesting.expectOne(`${URL_FILMES}/maxMinWinIntervalForProducers`);
        expect(requisicao.request.method).toBe('GET');
        requisicao.flush({ ...intervalos, campoExtra: 'ignorado' });

        expect(await resposta).toEqual(intervalos);
      });
    });

    describe(`Método ${FilmesApi.prototype.listarVencedoresPorAno.name}`, () => {
      it('Deve enviar o ano como parâmetro year e devolver os filmes', async () => {
        const resposta = firstValueFrom(api.listarVencedoresPorAno(1990));

        const requisicao = httpTesting.expectOne(`${URL_FILMES}/winnersByYear?year=1990`);
        expect(requisicao.request.method).toBe('GET');
        requisicao.flush([FILME]);

        expect(await resposta).toEqual([FILME]);
      });
    });

    it('Deve propagar o erro HTTP com o corpo ErroApi', async () => {
      const erroApi: ErroApi = {
        status: 400,
        timestamp: '2026-12-06T12:00:00Z',
        message: 'Invalid year',
      };
      const resposta = firstValueFrom(api.listarVencedoresPorAno(1990));

      httpTesting
        .expectOne(`${URL_FILMES}/winnersByYear?year=1990`)
        .flush(erroApi, { status: 400, statusText: 'Bad Request' });

      const erro = await resposta.catch((e: unknown) => e);
      expect(erro).toBeInstanceOf(HttpErrorResponse);
      expect((erro as HttpErrorResponse).status).toBe(400);
      expect((erro as HttpErrorResponse).error).toEqual(erroApi);
    });
  });
});
