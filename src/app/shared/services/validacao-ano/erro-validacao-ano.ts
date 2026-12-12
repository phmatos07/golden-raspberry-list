/** Erro de validação de ano, no formato aceito pelo `validate()` de `@angular/forms/signals`. */
export interface ErroValidacaoAno {
  kind: 'anoInteiro' | 'anoMinimoDigitos' | 'anoMaximoDigitos' | 'anoForaIntervalo';
  message: string;
}
