import { Component, output } from '@angular/core';
import { FiltroVencedorEnum } from '../filtro-vencedor.enum';
import { OPCOES_FILTRO_VENCEDOR } from './opcoes-filtro-vencedor.const';

/** Select "Winner?" do cabeçalho da lista de filmes. */
@Component({
  selector: 'app-filtro-vencedor',
  styleUrl: './filtro-vencedor.component.scss',
  templateUrl: './filtro-vencedor.component.html',
  host: { class: 'filtro-vencedor' },
})
export class FiltroVencedorComponent {
  vencedorAlteradoEmitter = output<FiltroVencedorEnum>();

  readonly opcoes = OPCOES_FILTRO_VENCEDOR;
  readonly valorPadrao = FiltroVencedorEnum.TODOS;

  selecionar(evento: Event): void {
    this.vencedorAlteradoEmitter.emit(
      (evento.target as HTMLSelectElement).value as FiltroVencedorEnum,
    );
  }
}
