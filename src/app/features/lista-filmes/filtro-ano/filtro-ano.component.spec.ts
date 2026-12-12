import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ANO_ATUAL } from '../../../shared/services/validacao-ano/ano-atual.token';
import { FiltroAnoComponent } from './filtro-ano.component';

describe(`${FiltroAnoComponent.name}`, () => {
  let fixture: ComponentFixture<FiltroAnoComponent>;
  let emissoes: (number | undefined)[];

  const elemento = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const campo = (): HTMLInputElement => elemento().querySelector('input') as HTMLInputElement;
  const erroValidacao = (): HTMLElement | null =>
    elemento().querySelector('.filtro-ano__erro-validacao');

  /** Digita no campo e propaga o valor até o observable do output (effects do `toObservable`). */
  const digitar = (valor: string): void => {
    campo().value = valor;
    campo().dispatchEvent(new Event('input'));
    TestBed.tick();
  };

  const sairDoCampo = (): void => {
    campo().dispatchEvent(new Event('blur'));
    fixture.detectChanges();
  };

  const pressionarEnter = (): void => {
    campo().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
  };

  const esperarValidacaoAcessivel = (mensagem: string): void => {
    const erro = erroValidacao();

    expect(erro?.textContent?.trim()).toBe(mensagem);
    expect(campo().getAttribute('aria-describedby')).toBe(erro?.id);
    expect(campo().getAttribute('aria-invalid')).toBe('true');
  };

  const esperarSemValidacao = (): void => {
    expect(erroValidacao()).toBeNull();
    expect(campo().hasAttribute('aria-invalid')).toBe(false);
    expect(campo().hasAttribute('aria-describedby')).toBe(false);
  };

  const aguardarDebounce = (ms = 400): void => {
    jest.advanceTimersByTime(ms);
    TestBed.tick();
  };

  beforeEach(async () => {
    jest.useFakeTimers();

    await TestBed.configureTestingModule({
      imports: [FiltroAnoComponent],
      providers: [{ provide: ANO_ATUAL, useValue: 2026 }],
    }).compileComponents();

    fixture = TestBed.createComponent(FiltroAnoComponent);
    emissoes = [];
    fixture.componentInstance.anoAlteradoEmitter.subscribe((ano) => emissoes.push(ano));
    TestBed.tick();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it(`${FiltroAnoComponent.name}: Deve ser criado`, () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('Deve ter placeholder e nome acessível "Filter by year"', () => {
    expect(campo().type).toBe('number');
    expect(campo().placeholder).toBe('Filter by year');
    expect(campo().getAttribute('aria-label')).toBe('Filter by year');
  });

  it('Não deve emitir ao iniciar', () => {
    aguardarDebounce();

    expect(emissoes).toEqual([]);
  });

  it('Deve emitir o ano só após 400 ms sem digitação', () => {
    digitar('1990');
    aguardarDebounce(399);

    expect(emissoes).toEqual([]);

    aguardarDebounce(1);

    expect(emissoes).toEqual([1990]);
  });

  it('Deve emitir apenas o último valor quando a digitação for rápida', () => {
    digitar('1');
    aguardarDebounce(100);
    digitar('19');
    aguardarDebounce(100);
    digitar('1990');
    aguardarDebounce();

    expect(emissoes).toEqual([1990]);
  });

  it.each(['199', '19900', '2030', '1990.5'])('Ano inválido %s não deve emitir', (valor) => {
    digitar(valor);
    aguardarDebounce();

    expect(emissoes).toEqual([]);
  });

  it('Não deve exibir validação enquanto o usuário digita', () => {
    digitar('199');
    aguardarDebounce();
    fixture.detectChanges();

    esperarSemValidacao();
  });

  it.each([
    ['com menos de 4 dígitos', '199', 'The year must have at least 4 digits.'],
    ['fora do intervalo', '2030', 'Enter a year between 1000 and 2026.'],
    ['não inteiro', '1990.5', 'Enter a whole year, without decimals.'],
  ])('Ano %s deve exibir validação acessível ao sair do campo', (_caso, valor, mensagem) => {
    digitar(valor);
    sairDoCampo();

    esperarValidacaoAcessivel(mensagem);
  });

  it('Ano com mais de 4 dígitos deve exibir validação acessível ao pressionar Enter', () => {
    digitar('19900');
    pressionarEnter();

    esperarValidacaoAcessivel('The year must have at most 4 digits.');
  });

  it.each([
    ['sair do campo', sairDoCampo],
    ['pressionar Enter', pressionarEnter],
  ])('Campo vazio não deve exibir validação ao %s', (_acao, acao) => {
    acao();

    esperarSemValidacao();
  });

  it('Nova digitação deve ocultar a validação exibida', () => {
    digitar('199');
    sairDoCampo();
    digitar('19');
    fixture.detectChanges();

    esperarSemValidacao();
  });

  it(`Método ${FiltroAnoComponent.prototype.exibirValidacaoSePreenchido.name} deve exibir a validação de novo após redigitar`, () => {
    digitar('199');
    sairDoCampo();
    digitar('19');
    sairDoCampo();

    esperarValidacaoAcessivel('The year must have at least 4 digits.');
  });

  it('Deve emitir undefined ao limpar o campo depois de um filtro aplicado', () => {
    digitar('1990');
    aguardarDebounce();
    digitar('');
    aguardarDebounce();

    expect(emissoes).toEqual([1990, undefined]);
    expect(erroValidacao()).toBeNull();
    expect(campo().hasAttribute('aria-invalid')).toBe(false);
  });

  it('Não deve emitir de novo o mesmo ano', () => {
    digitar('1990');
    aguardarDebounce();
    digitar('199');
    aguardarDebounce(100);
    digitar('1990');
    aguardarDebounce();

    expect(emissoes).toEqual([1990]);
  });
});
