import { Component, computed, inject, signal } from '@angular/core';
import { FormField, FormRoot, form, required, validate } from '@angular/forms/signals';
import { EstadoRequisicaoComponent } from '../../../../shared/components/estado-requisicao/estado-requisicao.component';
import { PainelComponent } from '../../../../shared/components/painel/painel.component';
import { ValidacaoAnoService } from '../../../../shared/services/validacao-ano/validacao-ano.service';
import { BuscaAno } from './busca-ano';
import { VencedoresPorAnoService } from './vencedores-por-ano.service';

let proximoId = 0;

@Component({
  selector: 'app-vencedores-por-ano',
  imports: [PainelComponent, EstadoRequisicaoComponent, FormRoot, FormField],
  providers: [VencedoresPorAnoService],
  styleUrl: './vencedores-por-ano.component.scss',
  templateUrl: './vencedores-por-ano.component.html',
  host: { class: 'vencedores-por-ano' },
})
export class VencedoresPorAnoComponent {
  /** `submit` do formulário: só chama a ação com o formulário válido; senão, marca o campo como tocado. */
  readonly formularioBusca = form(
    signal<BuscaAno>({ ano: null }),
    (caminho) => {
      required(caminho.ano, { message: 'Enter a year to search.' });
      validate(caminho.ano, ({ value }) => this.validacaoAnoService.validar(value()));
    },
    {
      submission: {
        action: async ({ ano }) => {
          this.vencedoresPorAnoService.buscar(ano().value() as number);
          return undefined;
        },
      },
    },
  );

  readonly idCampo = `vencedores-por-ano-campo-${proximoId}`;
  readonly idErroValidacao = `vencedores-por-ano-erro-${proximoId++}`;
  readonly anoBuscado = inject(VencedoresPorAnoService).anoBuscado;
  readonly vencedores = inject(VencedoresPorAnoService).vencedores;

  /**
   * Primeira mensagem de validação, exibida só após blur, Enter ou submit. Não usa `touched()`
   * porque o campo continua tocado enquanto o usuário redigita, e a mensagem precisa sumir.
   */
  mensagemValidacao = computed(() =>
    this.isValidacaoVisivel() ? (this.formularioBusca.ano().errors()[0]?.message ?? null) : null,
  );

  /** `value()` lança erro quando o resource está em erro; por isso a checagem de `hasValue()`. */
  linhas = computed(() => (this.vencedores.hasValue() ? this.vencedores.value() : []));

  vazio = computed(() => this.vencedores.hasValue() && this.vencedores.value().length === 0);

  mensagemVazio = computed(() => `No winners found for ${this.anoBuscado()}`);

  private readonly isValidacaoVisivel = signal(false);
  private readonly validacaoAnoService = inject(ValidacaoAnoService);
  private readonly vencedoresPorAnoService = inject(VencedoresPorAnoService);

  /** Submit (botão ou Enter): exibe inclusive o "obrigatório" do campo vazio. */
  exibirValidacao(): void {
    this.isValidacaoVisivel.set(true);
  }

  /** Blur: só valida o que o usuário digitou; sair do campo vazio não é erro. */
  exibirValidacaoSePreenchido(): void {
    if (this.formularioBusca.ano().value() !== null) {
      this.isValidacaoVisivel.set(true);
    }
  }

  /** Nova digitação esconde a mensagem anterior, para não confundir o usuário. */
  ocultarValidacao(): void {
    this.isValidacaoVisivel.set(false);
  }
}
