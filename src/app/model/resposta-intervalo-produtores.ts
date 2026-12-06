import { ProdutorComIntervalo } from './produtor-com-intervalo';

/**
 * Resposta de `GET /movies/maxMinWinIntervalForProducers`.
 * `min` e `max` são listas porque mais de um produtor pode empatar no mesmo intervalo.
 */
export class RespostaIntervaloProdutores {
  min!: ProdutorComIntervalo[];
  max!: ProdutorComIntervalo[];
}
