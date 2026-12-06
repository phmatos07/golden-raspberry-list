import { FiltroVencedorEnum } from '../filtro-vencedor.enum';
import { OpcaoFiltroVencedor } from './opcao-filtro-vencedor';

/** Opções do select "Winner?", na ordem do Anexo 2. */
export const OPCOES_FILTRO_VENCEDOR: readonly OpcaoFiltroVencedor[] = [
  { rotulo: 'Yes/No', valor: FiltroVencedorEnum.TODOS },
  { rotulo: 'Yes', valor: FiltroVencedorEnum.SIM },
  { rotulo: 'No', valor: FiltroVencedorEnum.NAO },
];

