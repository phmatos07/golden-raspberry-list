import { Component, input } from '@angular/core';
import { ProdutorComIntervalo } from '../../../../../model/produtor-com-intervalo';
import { EstadoRequisicaoComponent } from '../../../../../shared/components/estado-requisicao/estado-requisicao.component';

let proximoId = 0;

/** Subtítulo + tabela de um grupo de produtores ("Maximum" ou "Minimum"). Apenas apresentação. */
@Component({
  selector: 'app-tabela-intervalo-produtores',
  imports: [EstadoRequisicaoComponent],
  styleUrl: './tabela-intervalo-produtores.component.scss',
  templateUrl: './tabela-intervalo-produtores.component.html',
  host: { class: 'tabela-intervalo-produtores' },
})
export class TabelaIntervaloProdutoresComponent {
  titulo = input.required<string>();
  produtores = input.required<ProdutorComIntervalo[]>();

  /** Liga a tabela ao subtítulo (`aria-labelledby`), já que a tabela não tem `<caption>` visível. */
  readonly idTitulo = `tabela-intervalo-produtores-titulo-${proximoId++}`;
  readonly mensagemVazio = 'Não há produtores com este intervalo.';
}
