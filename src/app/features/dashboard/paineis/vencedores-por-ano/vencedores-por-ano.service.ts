import { Service, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FilmesApi } from '../../../../api/filmes.api';

/** Estado do painel "vencedores por ano". Provido no componente do painel. */
@Service({ autoProvided: false })
export class VencedoresPorAnoService {
  /** Ano da última busca; `undefined` até a primeira busca. */
  readonly anoBuscado = signal<number | undefined>(undefined);

  // Com `params` indefinido o resource fica ocioso: nenhuma requisição antes da primeira busca.
  readonly vencedores = rxResource({
    params: () => this.anoBuscado(),
    stream: ({ params: ano }) => this.filmesApi.listarVencedoresPorAno(ano),
  });

  private readonly filmesApi = inject(FilmesApi);

  /**
   * Busca os vencedores do ano informado. Repetir o mesmo ano não altera o signal, que ignora
   * valores iguais; por isso a busca é refeita com `reload()`.
   */
  buscar(ano: number): void {
    if (this.anoBuscado() === ano) {
      this.vencedores.reload();
      return;
    }

    this.anoBuscado.set(ano);
  }
}
