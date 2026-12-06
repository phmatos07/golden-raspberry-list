import { Component, input } from '@angular/core';

/** Sequencial para gerar ids únicos de título entre instâncias (usado no aria-labelledby). */
let proximoIdPainel = 0;

/**
 * @description Card com título e conteúdo projetado (Anexos 1 e 2).
 * O estilo do bloco `painel` fica em `src/styles.scss`, pois é reutilizado fora deste componente.
 */
@Component({
  selector: 'app-painel',
  templateUrl: './painel.component.html',
})
export class PainelComponent {
  titulo = input.required<string>();

  readonly idTitulo = `painel-titulo-${proximoIdPainel++}`;
}
