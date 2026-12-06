import { Component, computed, inject } from '@angular/core';
import { EstadoRequisicaoComponent } from '../../shared/components/estado-requisicao/estado-requisicao.component';
import { PaginacaoComponent } from '../../shared/components/paginacao/paginacao.component';
import { FiltroAnoComponent } from './filtro-ano/filtro-ano.component';
import { FiltroVencedorComponent } from './filtros-vencedor/filtro-vencedor.component';
import { ListaFilmesService } from './lista-filmes.service';

@Component({
  selector: 'app-lista-filmes',
  imports: [
    EstadoRequisicaoComponent,
    PaginacaoComponent,
    FiltroAnoComponent,
    FiltroVencedorComponent,
  ],
  providers: [ListaFilmesService],
  styleUrl: './lista-filmes.component.scss',
  templateUrl: './lista-filmes.component.html',
  host: { class: 'lista-filmes' },
})
export class ListaFilmesComponent {
  readonly listaFilmesService = inject(ListaFilmesService);
  readonly filmes = this.listaFilmesService.filmes;

  linhas = computed(() => this.listaFilmesService.paginaExibida()?.content ?? []);

  /** Vazio só depois de a busca terminar, para não piscar a mensagem durante a troca de página. */
  vazio = computed(
    () => this.filmes.hasValue() && !this.filmes.isLoading() && this.filmes.value().empty,
  );
}
