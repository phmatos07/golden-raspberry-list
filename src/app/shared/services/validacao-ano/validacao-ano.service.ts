import { Service, inject } from '@angular/core';
import { ANO_ATUAL } from './ano-atual.token';
import { ErroValidacaoAno } from './erro-validacao-ano';
import { ANO_MINIMO, QUANTIDADE_DIGITOS_ANO } from './validacao-ano.const';

/** Regras de validação dos campos de ano, compartilhadas entre as features. */
@Service()
export class ValidacaoAnoService {
  private readonly anoAtual = inject(ANO_ATUAL);

  /**
   * Devolve só o primeiro erro, na ordem inteiro → mínimo de dígitos → máximo de dígitos → faixa.
   * Campo vazio (`null`) não é responsabilidade deste serviço: quem exige o valor é o formulário.
   */
  validar(ano: number | null): ErroValidacaoAno | undefined {
    if (ano === null) {
      return undefined;
    }

    return (
      this.validarInteiro(ano) ??
      this.validarMinimoDigitos(ano) ??
      this.validarMaximoDigitos(ano) ??
      this.validarIntervalo(ano)
    );
  }

  private validarInteiro(ano: number): ErroValidacaoAno | undefined {
    return Number.isInteger(ano)
      ? undefined
      : { kind: 'anoInteiro', message: 'Enter a whole year, without decimals.' };
  }

  private validarMinimoDigitos(ano: number): ErroValidacaoAno | undefined {
    return this.contarDigitos(ano) < QUANTIDADE_DIGITOS_ANO
      ? {
          kind: 'anoMinimoDigitos',
          message: `The year must have at least ${QUANTIDADE_DIGITOS_ANO} digits.`,
        }
      : undefined;
  }

  private validarMaximoDigitos(ano: number): ErroValidacaoAno | undefined {
    return this.contarDigitos(ano) > QUANTIDADE_DIGITOS_ANO
      ? {
          kind: 'anoMaximoDigitos',
          message: `The year must have at most ${QUANTIDADE_DIGITOS_ANO} digits.`,
        }
      : undefined;
  }

  private validarIntervalo(ano: number): ErroValidacaoAno | undefined {
    return ano >= ANO_MINIMO && ano <= this.anoAtual
      ? undefined
      : {
          kind: 'anoForaIntervalo',
          message: `Enter a year between ${ANO_MINIMO} and ${this.anoAtual}.`,
        };
  }

  /** O sinal de negativo não conta como dígito; um ano negativo é barrado pela faixa. */
  private contarDigitos(ano: number): number {
    return String(Math.abs(ano)).length;
  }
}
