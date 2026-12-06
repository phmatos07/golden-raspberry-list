import { Component, computed, inject } from '@angular/core';
import { EstadoRequisicaoComponent } from '../../../../shared/components/estado-requisicao/estado-requisicao.component';
import { PainelComponent } from '../../../../shared/components/painel/painel.component';
import { AnosMultiplosVencedoresService } from './anos-multiplos-vencedores.service';

@Component({
  selector: 'app-anos-multiplos-vencedores',
  imports: [PainelComponent, EstadoRequisicaoComponent],
  providers: [AnosMultiplosVencedoresService],
  templateUrl: './anos-multiplos-vencedores.component.html',
})
export class AnosMultiplosVencedoresComponent {
  readonly anos = inject(AnosMultiplosVencedoresService).anos;

  /** `value()` lança erro quando o resource está em erro; por isso a checagem de `hasValue()`. */
  linhas = computed(() => (this.anos.hasValue() ? this.anos.value() : []));

  vazio = computed(() => this.anos.hasValue() && this.anos.value().length === 0);
}
