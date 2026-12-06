import { Component, computed, input, output } from '@angular/core';
import { TAMANHO_JANELA_PAGINAS } from './paginacao.const';

/**
 * Controles de paginação (apenas apresentação). Trabalha com índices 0-based, como a API,
 * e exibe os números a partir de 1.
 */
@Component({
  selector: 'app-paginacao',
  styleUrl: './paginacao.component.scss',
  templateUrl: './paginacao.component.html',
})
export class PaginacaoComponent {
  paginaAtual = input.required<number>();
  totalPaginas = input.required<number>();

  paginaAlteradaEmitter = output<number>();

  /** Índices (0-based) da janela de páginas, centrada na atual sem ultrapassar os limites. */
  paginasVisiveis = computed(() => {
    const totalPaginas = this.totalPaginas();
    const inicioMaximo = Math.max(0, totalPaginas - TAMANHO_JANELA_PAGINAS);
    const inicio = Math.min(
      Math.max(0, this.paginaAtual() - Math.floor(TAMANHO_JANELA_PAGINAS / 2)),
      inicioMaximo,
    );
    const quantidade = Math.min(TAMANHO_JANELA_PAGINAS, totalPaginas);

    return Array.from({ length: quantidade }, (_, deslocamento) => inicio + deslocamento);
  });

  exibirPaginacao = computed(() => this.totalPaginas() > 1);

  isPrimeiraPagina = computed(() => this.paginaAtual() <= 0);

  isUltimaPagina = computed(() => this.paginaAtual() >= this.totalPaginas() - 1);

  /** Emite a página escolhida; clicar na página atual não gera nova emissão. */
  irParaPagina(pagina: number): void {
    if (pagina === this.paginaAtual()) {
      return;
    }

    this.paginaAlteradaEmitter.emit(pagina);
  }
}
