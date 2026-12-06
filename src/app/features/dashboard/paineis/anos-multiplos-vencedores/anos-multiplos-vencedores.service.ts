import { Service, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FilmesApi } from '../../../../api/filmes.api';

/** Estado do painel "anos com múltiplos vencedores". Provido no componente do painel. */
@Service({ autoProvided: false })
export class AnosMultiplosVencedoresService {
  // O stream é executado de forma preguiçosa (após a construção), quando `filmesApi` já existe.
  readonly anos = rxResource({
    stream: () => this.filmesApi.listarAnosComMultiplosVencedores(),
  });

  private readonly filmesApi = inject(FilmesApi);
}
