import { InjectionToken } from '@angular/core';

/** Ano corrente, limite superior dos campos de ano. Token para que os testes fixem o valor. */
export const ANO_ATUAL = new InjectionToken<number>('ANO_ATUAL', {
  providedIn: 'root',
  factory: () => new Date().getFullYear(),
});
