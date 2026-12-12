import { Component, computed, inject, signal } from '@angular/core';
import { outputFromObservable, toObservable } from '@angular/core/rxjs-interop';
import { FormField, form, validate } from '@angular/forms/signals';
import { debounceTime, distinctUntilChanged, filter, map, skip, startWith } from 'rxjs';
import { ValidacaoAnoService } from '../../../shared/services/validacao-ano/validacao-ano.service';
import { DEBOUNCE_FILTRO_ANO_MS } from './debounce-filtro-ano.const';

let proximoId = 0;

/** Campo "Filter by year" do cabeçalho da lista de filmes. */
@Component({
  selector: 'app-filtro-ano',
  imports: [FormField],
  styleUrl: './filtro-ano.component.scss',
  templateUrl: './filtro-ano.component.html',
  host: { class: 'filtro-ano' },
})
export class FiltroAnoComponent {
  /** Campo vazio é válido (limpa o filtro); preenchido, segue as regras de `ValidacaoAnoService`. */
  readonly formularioFiltro = form(signal<{ ano: number | null }>({ ano: null }), (caminho) => {
    validate(caminho.ano, ({ value }) => this.validacaoAnoService.validar(value()));
  });

  /**
   * Primeira mensagem de validação, exibida só após blur ou Enter. A emissão do filtro não depende
   * dela: um valor inválido nunca filtra, mesmo com a mensagem oculta durante a digitação.
   */
  mensagemValidacao = computed(() =>
    this.isValidacaoVisivel() ? (this.formularioFiltro.ano().errors()[0]?.message ?? null) : null,
  );

  readonly idErroValidacao = `filtro-ano-erro-${proximoId++}`;

  /**
   * Emite o ano (ou `undefined` ao limpar o campo) após a pausa na digitação, só com valor válido.
   * `startWith` + `skip(1)` servem de semente para o `distinctUntilChanged`: o filtro começa vazio,
   * então limpar um campo que nunca filtrou não emite (e não volta a lista para a página 1).
   */
  readonly anoAlteradoEmitter = outputFromObservable(
    toObservable(this.formularioFiltro.ano().value).pipe(
      debounceTime(DEBOUNCE_FILTRO_ANO_MS),
      filter(() => this.formularioFiltro.ano().valid()),
      map((ano) => ano ?? undefined),
      startWith(undefined),
      distinctUntilChanged(),
      skip(1),
    ),
  );

  private readonly isValidacaoVisivel = signal(false);
  private readonly validacaoAnoService = inject(ValidacaoAnoService);

  /** Blur ou Enter: só valida o que o usuário digitou; campo vazio é um filtro limpo, não um erro. */
  exibirValidacaoSePreenchido(): void {
    if (this.formularioFiltro.ano().value() !== null) {
      this.isValidacaoVisivel.set(true);
    }
  }

  /** Nova digitação esconde a mensagem anterior, para não confundir o usuário. */
  ocultarValidacao(): void {
    this.isValidacaoVisivel.set(false);
  }
}
