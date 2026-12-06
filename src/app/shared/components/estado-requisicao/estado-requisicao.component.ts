import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, input } from '@angular/core';
import { ErroApi } from '../../../model/erro-api';
import { MENSAGEM_ERRO_PADRAO } from './estado-requisicao.const';

/**
 * @description Exibe o estado de uma requisição: carregando, erro ou vazio, nessa ordem de prioridade.
 * Quando nenhum estado está ativo, não renderiza nada.
 */
@Component({
  selector: 'app-estado-requisicao',
  styleUrl: './estado-requisicao.component.scss',
  templateUrl: './estado-requisicao.component.html',
})
export class EstadoRequisicaoComponent {
  carregando = input(false);
  erro = input<unknown>(undefined);
  vazio = input(false);
  mensagemVazio = input('Nenhum dado encontrado');

  possuiErro = computed(() => this.erro() !== undefined && this.erro() !== null);

  /** @description Usa a mensagem do corpo `ErroApi` quando a API a envia; caso contrário, uma mensagem genérica. */
  mensagemErro = computed(() => {
    const erro = this.erro();

    if (erro instanceof HttpErrorResponse && this.isErroApi(erro.error)) {
      return erro.error.message;
    }

    return MENSAGEM_ERRO_PADRAO;
  });

  private isErroApi(corpo: unknown): corpo is ErroApi {
    return (
      typeof corpo === 'object' &&
      corpo !== null &&
      typeof (corpo as Partial<ErroApi>).message === 'string' &&
      (corpo as ErroApi).message.trim() !== ''
    );
  }
}
