import { Component, computed, signal } from '@angular/core';
import { outputFromObservable, toObservable } from '@angular/core/rxjs-interop';
import { FormField, form, validate } from '@angular/forms/signals';
import { debounceTime, distinctUntilChanged, filter, map, skip, startWith } from 'rxjs';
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
  /** Campo vazio é válido (limpa o filtro); preenchido, precisa ser um ano inteiro de 4 dígitos. */
  readonly formularioFiltro = form(signal<{ ano: number | null }>({ ano: null }), (caminho) => {
    validate(caminho.ano, ({ value }) => {
      const ano = value();
      return ano === null || this.isAnoValido(ano)
        ? undefined
        : { kind: 'anoQuatroDigitos', message: 'Enter a 4-digit year.' };
    });
  });

  /** Mensagem exibida assim que o valor digitado fica inválido (o filtro age sem botão de envio). */
  mensagemValidacao = computed(() => this.formularioFiltro.ano().errors()[0]?.message ?? null);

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

  private isAnoValido(ano: number): boolean {
    return Number.isInteger(ano) && ano >= 1000 && ano <= 9999;
  }
}
