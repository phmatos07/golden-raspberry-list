import { Service, computed, inject, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FilmesApi } from '../../api/filmes.api';
import { Filme } from '../../model/filme';
import { FiltroFilmes } from '../../model/filtro-filmes';
import { Pagina } from '../../model/pagina';
import { FiltroVencedorEnum } from './filtro-vencedor.enum';
import { TAMANHO_PAGINA_FILMES } from './lista-filmes.const';

/** Estado da lista de filmes (página e filtros) e carga paginada no servidor. */
@Service({ autoProvided: false })
export class ListaFilmesService {
  /** Índice da página atual (0-based, como na API). */
  readonly pagina = signal(0);
  readonly ano = signal<number | undefined>(undefined);
  readonly vencedor = signal<boolean | undefined>(undefined);

  /** `year` e `winner` só entram no filtro quando definidos; a `FilmesApi` omite os indefinidos. */
  readonly filtro = computed<FiltroFilmes>(() => ({
    page: this.pagina(),
    size: TAMANHO_PAGINA_FILMES,
    year: this.ano(),
    winner: this.vencedor(),
  }));

  // O stream é executado de forma preguiçosa (após a construção), quando `filmesApi` já existe.
  readonly filmes = rxResource({
    params: () => this.filtro(),
    stream: ({ params }) => this.filmesApi.listarFilmes(params),
  });

  /**
   * Última página recebida. Enquanto a próxima carrega, o resource fica sem valor; manter a
   * página anterior evita que a tabela e a paginação sumam e a tela "pule". Em erro, limpa.
   */
  readonly paginaExibida = linkedSignal<
    { recebida: Pagina<Filme> | undefined; possuiErro: boolean },
    Pagina<Filme> | undefined
  >({
    source: () => ({
      recebida: this.filmes.hasValue() ? this.filmes.value() : undefined,
      possuiErro: this.filmes.error() !== undefined,
    }),
    computation: ({ recebida, possuiErro }, anterior) =>
      possuiErro ? undefined : (recebida ?? anterior?.value),
  });

  readonly totalPaginas = computed(() => this.paginaExibida()?.totalPages ?? 0);

  private readonly filmesApi = inject(FilmesApi);

  irParaPagina(pagina: number): void {
    this.pagina.set(pagina);
  }

  /** Novo filtro muda o total de páginas; por isso a listagem volta para a primeira página. */
  filtrarPorAno(ano: number | undefined): void {
    this.ano.set(ano);
    this.pagina.set(0);
  }

  filtrarPorVencedor(filtro: FiltroVencedorEnum): void {
    this.vencedor.set(this.converterFiltroVencedor(filtro));
    this.pagina.set(0);
  }

  /** "Yes/No" não filtra (`undefined`, parâmetro omitido); "Yes" e "No" viram `true`/`false`. */
  converterFiltroVencedor(filtro: FiltroVencedorEnum): boolean | undefined {
    switch (filtro) {
      case FiltroVencedorEnum.SIM:
        return true;
      case FiltroVencedorEnum.NAO:
        return false;
      default:
        return undefined;
    }
  }
}
