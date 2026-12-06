import { ComponentFixture, TestBed } from '@angular/core/testing';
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

  const aguardarDebounce = (ms = 400): void => {
    jest.advanceTimersByTime(ms);
    TestBed.tick();
  };

  beforeEach(async () => {
    jest.useFakeTimers();

    await TestBed.configureTestingModule({
      imports: [FiltroAnoComponent],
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

  it.each([
    ['com menos de 4 dígitos', '199'],
    ['com mais de 4 dígitos', '19900'],
    ['não inteiro', '1990.5'],
  ])('Ano %s não deve emitir e deve exibir validação acessível', (_caso, valor) => {
    digitar(valor);
    aguardarDebounce();

    const erro = erroValidacao();

    expect(emissoes).toEqual([]);
    expect(erro?.textContent?.trim()).toBe('Enter a 4-digit year.');
    expect(campo().getAttribute('aria-describedby')).toBe(erro?.id);
    expect(campo().getAttribute('aria-invalid')).toBe('true');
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
