/** Filme indicado ao Golden Raspberry Awards (MovieResponse da API). */
export class Filme {
  id!: number;
  year!: number;
  title!: string;
  studios!: string[];
  producers!: string[];
  winner!: boolean;
}
