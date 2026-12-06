import { Component, computed, inject, signal } from '@angular/core';
import { FormField, FormRoot, form, max, min, required, validate } from '@angular/forms/signals';
import { EstadoRequisicaoComponent } from '../../../../shared/components/estado-requisicao/estado-requisicao.component';
import { PainelComponent } from '../../../../shared/components/painel/painel.component';
import { BuscaAno } from './busca-ano';
import { ANO_MAXIMO_BUSCA, ANO_MINIMO_BUSCA } from './vencedores-por-ano.const';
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
      min(caminho.ano, ANO_MINIMO_BUSCA, { message: this.mensagemIntervalo });
      max(caminho.ano, ANO_MAXIMO_BUSCA, { message: this.mensagemIntervalo });
      validate(caminho.ano, ({ value }) => {
        const ano = value();
        return ano !== null && !Number.isInteger(ano)
          ? { kind: 'anoInteiro', message: 'Enter a whole year, without decimals.' }
          : undefined;
      });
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

  /** Primeira mensagem de validação, exibida só depois que o usuário interagiu ou tentou buscar. */
  mensagemValidacao = computed(() => {
    const campoAno = this.formularioBusca.ano();
    return campoAno.touched() ? (campoAno.errors()[0]?.message ?? null) : null;
  });

  /** `value()` lança erro quando o resource está em erro; por isso a checagem de `hasValue()`. */
  linhas = computed(() => (this.vencedores.hasValue() ? this.vencedores.value() : []));

  vazio = computed(() => this.vencedores.hasValue() && this.vencedores.value().length === 0);

  mensagemVazio = computed(() => `No winners found for ${this.anoBuscado()}`);

  private readonly vencedoresPorAnoService = inject(VencedoresPorAnoService);

  private get mensagemIntervalo(): string {
    return `Enter a year between ${ANO_MINIMO_BUSCA} and ${ANO_MAXIMO_BUSCA}.`;
  }
}
