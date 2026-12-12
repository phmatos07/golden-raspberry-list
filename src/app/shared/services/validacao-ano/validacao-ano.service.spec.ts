import { TestBed } from '@angular/core/testing';
import { ANO_ATUAL } from './ano-atual.token';
import { ValidacaoAnoService } from './validacao-ano.service';

describe(`${ValidacaoAnoService.name}`, () => {
  const ANO_ATUAL_TESTE = 2026;

  describe('Com ano atual fixo', () => {
    let service: ValidacaoAnoService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        providers: [{ provide: ANO_ATUAL, useValue: ANO_ATUAL_TESTE }],
      });
      service = TestBed.inject(ValidacaoAnoService);
    });

    it(`${ValidacaoAnoService.name}: Deve ser criado`, () => {
      expect(service).toBeTruthy();
    });

    it('Campo vazio (null) não deve ter erro', () => {
      expect(service.validar(null)).toBeUndefined();
    });

    it.each([1000, 1990, 2026])('Ano %s deve ser válido', (ano) => {
      expect(service.validar(ano)).toBeUndefined();
    });

    it('Ano com decimais deve exigir ano inteiro', () => {
      expect(service.validar(1990.5)).toEqual({
        kind: 'anoInteiro',
        message: 'Enter a whole year, without decimals.',
      });
    });

    it.each([
      ['199', 199],
      ['0999 (valor 999)', 999],
    ])('Ano %s deve exigir no mínimo 4 dígitos', (_caso, ano) => {
      expect(service.validar(ano)).toEqual({
        kind: 'anoMinimoDigitos',
        message: 'The year must have at least 4 digits.',
      });
    });

    it('Ano com mais de 4 dígitos deve exigir no máximo 4 dígitos', () => {
      expect(service.validar(19900)).toEqual({
        kind: 'anoMaximoDigitos',
        message: 'The year must have at most 4 digits.',
      });
    });

    it.each([2027, -1999])('Ano %s deve estar entre 1000 e o ano atual', (ano) => {
      expect(service.validar(ano)).toEqual({
        kind: 'anoForaIntervalo',
        message: 'Enter a year between 1000 and 2026.',
      });
    });

    it('Deve devolver só o primeiro erro, na ordem das regras', () => {
      expect(service.validar(19.5)?.kind).toBe('anoInteiro');
      expect(service.validar(99999)?.kind).toBe('anoMaximoDigitos');
    });
  });

  describe('Sem sobrescrever o ano atual', () => {
    it('Deve usar o ano corrente como limite superior', () => {
      const anoCorrente = new Date().getFullYear();
      const service = TestBed.inject(ValidacaoAnoService);

      expect(service.validar(anoCorrente)).toBeUndefined();
      expect(service.validar(anoCorrente + 1)).toEqual({
        kind: 'anoForaIntervalo',
        message: `Enter a year between 1000 and ${anoCorrente}.`,
      });
    });
  });
});
