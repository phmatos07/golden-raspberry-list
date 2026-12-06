import { FiltroVencedorEnum } from '../filtro-vencedor.enum';

/** Opção exibida no select "Winner?". */
export interface OpcaoFiltroVencedor {
  rotulo: string;
  valor: FiltroVencedorEnum;
}
