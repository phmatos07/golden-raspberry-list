import { Component, inject } from '@angular/core';
import { EstadoRequisicaoComponent } from '../../../../shared/components/estado-requisicao/estado-requisicao.component';
import { PainelComponent } from '../../../../shared/components/painel/painel.component';
import { IntervaloProdutoresService } from './intervalo-produtores.service';
import { TabelaIntervaloProdutoresComponent } from './tabela-intervalo-produtores/tabela-intervalo-produtores.component';

@Component({
  selector: 'app-intervalo-produtores',
  imports: [PainelComponent, EstadoRequisicaoComponent, TabelaIntervaloProdutoresComponent],
  providers: [IntervaloProdutoresService],
  styleUrl: './intervalo-produtores.component.scss',
  templateUrl: './intervalo-produtores.component.html',
  host: { class: 'intervalo-produtores' },
})
export class IntervaloProdutoresComponent {
  readonly intervalos = inject(IntervaloProdutoresService).intervalos;
}
