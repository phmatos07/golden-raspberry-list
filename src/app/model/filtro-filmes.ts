/** Filtro da listagem paginada de filmes. `page` começa em 0, como na API. */
export interface FiltroFilmes {
  page: number;
  size: number;
  year?: number;
  winner?: boolean;
}
