import { Service, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { FilmesApi } from '../../../../api/filmes.api';
import { EstudioComVitorias } from '../../../../model/estudio-com-vitorias';
import { QUANTIDADE_TOP_ESTUDIOS } from './top-estudios.const';

/** Estado do painel "top 3 estúdios". Provido no componente do painel. */
@Service({ autoProvided: false })
export class TopEstudiosService {
  // O stream é executado de forma preguiçosa (após a construção), quando `filmesApi` já existe.
  readonly estudios = rxResource({
    stream: () =>
      this.filmesApi
        .listarEstudiosComVitorias()
        .pipe(map((estudios) => this.selecionarTopEstudios(estudios))),
  });

  private readonly filmesApi = inject(FilmesApi);

  /**
   * A API devolve todos os estúdios; o painel mostra só os que têm mais vitórias.
   * Ordena uma cópia (a entrada não é mutada) em ordem decrescente de `winCount`.
   * O `sort` é estável, então estúdios empatados mantêm a ordem em que a API os enviou.
   */
  selecionarTopEstudios(estudios: EstudioComVitorias[]): EstudioComVitorias[] {
    return [...estudios]
      .sort((estudioA, estudioB) => estudioB.winCount - estudioA.winCount)
      .slice(0, QUANTIDADE_TOP_ESTUDIOS);
  }
}
