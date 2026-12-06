import { Component, computed, inject } from '@angular/core';
import { EstadoRequisicaoComponent } from '../../../../shared/components/estado-requisicao/estado-requisicao.component';
import { PainelComponent } from '../../../../shared/components/painel/painel.component';
import { TopEstudiosService } from './top-estudios.service';

@Component({
  selector: 'app-top-estudios',
  imports: [PainelComponent, EstadoRequisicaoComponent],
  providers: [TopEstudiosService],
  templateUrl: './top-estudios.component.html',
})
export class TopEstudiosComponent {
  readonly estudios = inject(TopEstudiosService).estudios;

  /** `value()` lança erro quando o resource está em erro; por isso a checagem de `hasValue()`. */
  linhas = computed(() => (this.estudios.hasValue() ? this.estudios.value() : []));

  vazio = computed(() => this.estudios.hasValue() && this.estudios.value().length === 0);
}
