/** Página de resultados da API (PageMovieResponse). `number` começa em 0. */
export class Pagina<T> {
  content!: T[];
  totalElements!: number;
  totalPages!: number;
  size!: number;
  number!: number;
  numberOfElements!: number;
  first!: boolean;
  last!: boolean;
  empty!: boolean;
}
