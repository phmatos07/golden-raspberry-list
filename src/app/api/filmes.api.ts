import { HttpClient, HttpParams } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { AnoComVencedores } from '../model/ano-com-vencedores';
import { EstudioComVitorias } from '../model/estudio-com-vitorias';
import { Filme } from '../model/filme';
import { FiltroFilmes } from '../model/filtro-filmes';
import { Pagina } from '../model/pagina';
import { RespostaAnosMultiplosVencedores } from '../model/resposta-anos-multiplos-vencedores';
import { RespostaEstudiosVitorias } from '../model/resposta-estudios-vitorias';
import { RespostaIntervaloProdutores } from '../model/resposta-intervalo-produtores';

/**
 * @description Único ponto do app que conhece as URLs e o formato da API de filmes (Adapter).
 * Os envelopes de resposta (`years`, `studios`) são removidos aqui, para que os consumidores
 * recebam diretamente as listas.
 */
@Service()
export class FilmesApi {
  private readonly http = inject(HttpClient);
  private readonly urlFilmes = `${environment.apiBaseUrl}/movies`;

  listarFilmes(filtro: FiltroFilmes): Observable<Pagina<Filme>> {
    return this.http.get<Pagina<Filme>>(this.urlFilmes, { params: this.montarParametros(filtro) });
  }

  listarAnosComMultiplosVencedores(): Observable<AnoComVencedores[]> {
    return this.http
      .get<RespostaAnosMultiplosVencedores>(`${this.urlFilmes}/yearsWithMultipleWinners`)
      .pipe(map((resposta) => resposta.years));
  }

  listarEstudiosComVitorias(): Observable<EstudioComVitorias[]> {
    return this.http
      .get<RespostaEstudiosVitorias>(`${this.urlFilmes}/studiosWithWinCount`)
      .pipe(map((resposta) => resposta.studios));
  }

  buscarIntervaloPremiosProdutores(): Observable<RespostaIntervaloProdutores> {
    return this.http
      .get<RespostaIntervaloProdutores>(`${this.urlFilmes}/maxMinWinIntervalForProducers`)
      .pipe(map(({ min, max }) => ({ min, max })));
  }

  listarVencedoresPorAno(ano: number): Observable<Filme[]> {
    return this.http.get<Filme[]>(`${this.urlFilmes}/winnersByYear`, {
      params: new HttpParams().set('year', ano),
    });
  }

  /**
   * @description `year` e `winner` só entram na query quando definidos (`winner=false` é um filtro válido).
   */
  private montarParametros(filtro: FiltroFilmes): HttpParams {
    let parametros = new HttpParams().set('page', filtro.page).set('size', filtro.size);

    if (filtro.year !== undefined) {
      parametros = parametros.set('year', filtro.year);
    }

    if (filtro.winner !== undefined) {
      parametros = parametros.set('winner', filtro.winner);
    }

    return parametros;
  }
}
