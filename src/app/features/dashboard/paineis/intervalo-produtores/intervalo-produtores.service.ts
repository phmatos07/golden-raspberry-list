import { Service, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FilmesApi } from '../../../../api/filmes.api';

/** Estado do painel "intervalo entre vitórias de produtores". Provido no componente do painel. */
@Service({ autoProvided: false })
export class IntervaloProdutoresService {
  // O stream é executado de forma preguiçosa (após a construção), quando `filmesApi` já existe.
  readonly intervalos = rxResource({
    stream: () => this.filmesApi.buscarIntervaloPremiosProdutores(),
  });

  private readonly filmesApi = inject(FilmesApi);
}
