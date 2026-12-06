import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginacaoComponent } from './paginacao.component';

describe(`${PaginacaoComponent.name}`, () => {
  let fixture: ComponentFixture<PaginacaoComponent>;
  let component: PaginacaoComponent;
  let emissoes: number[];

  const elemento = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const botao = (rotulo: string): HTMLButtonElement =>
    elemento().querySelector(`button[aria-label="${rotulo}"]`) as HTMLButtonElement;
  const numerosVisiveis = (): (string | undefined)[] =>
    Array.from(elemento().querySelectorAll('.paginacao__botao--numero')).map((numero) =>
      numero.textContent?.trim(),
    );

  const renderizar = async (paginaAtual: number, totalPaginas: number): Promise<void> => {
    fixture.componentRef.setInput('paginaAtual', paginaAtual);
    fixture.componentRef.setInput('totalPaginas', totalPaginas);
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginacaoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PaginacaoComponent);
    component = fixture.componentInstance;
    emissoes = [];
    component.paginaAlteradaEmitter.subscribe((pagina) => emissoes.push(pagina));
  });

  it(`${PaginacaoComponent.name}: Deve ser criado`, async () => {
    await renderizar(0, 14);

    expect(component).toBeTruthy();
  });

  describe('Janela de páginas', () => {
    it.each([
      [0, ['1', '2', '3', '4', '5']],
      [1, ['1', '2', '3', '4', '5']],
      [6, ['5', '6', '7', '8', '9']],
      [12, ['10', '11', '12', '13', '14']],
      [13, ['10', '11', '12', '13', '14']],
    ])('Com 14 páginas e página atual %i, deve exibir %p', async (paginaAtual, esperado) => {
      await renderizar(paginaAtual, 14);

      expect(numerosVisiveis()).toEqual(esperado);
    });

    it('Deve exibir todas as páginas quando houver menos de 5', async () => {
      await renderizar(1, 3);

      expect(numerosVisiveis()).toEqual(['1', '2', '3']);
    });
  });

  describe('Renderização', () => {
    it.each([0, 1])('Não deve renderizar nada com %i página(s)', async (totalPaginas) => {
      await renderizar(0, totalPaginas);

      expect(elemento().querySelector('nav')).toBeNull();
    });

    it('Deve exibir os controles na ordem do Anexo 2, dentro de um nav rotulado', async () => {
      await renderizar(0, 14);

      const rotulos = Array.from(elemento().querySelectorAll('button')).map((cada) =>
        cada.getAttribute('aria-label'),
      );

      expect(elemento().querySelector('nav')?.getAttribute('aria-label')).toBe('Pagination');
      expect(rotulos).toEqual([
        'First page',
        'Previous page',
        'Page 1',
        'Page 2',
        'Page 3',
        'Page 4',
        'Page 5',
        'Next page',
        'Last page',
      ]);
      expect(
        Array.from(elemento().querySelectorAll('button')).every((cada) => cada.type === 'button'),
      ).toBe(true);
      expect(
        Array.from(elemento().querySelectorAll('svg')).every(
          (icone) => icone.getAttribute('aria-hidden') === 'true',
        ),
      ).toBe(true);
    });

    it('Deve marcar somente a página atual com aria-current e o modificador --atual', async () => {
      await renderizar(6, 14);

      const atuais = Array.from(elemento().querySelectorAll('[aria-current="page"]'));

      expect(atuais).toHaveLength(1);
      expect(atuais[0].textContent?.trim()).toBe('7');
      expect(atuais[0].classList).toContain('paginacao__botao--atual');
      expect(elemento().querySelectorAll('.paginacao__botao--atual')).toHaveLength(1);
    });
  });

  describe('Estados desabilitados', () => {
    it('Na primeira página, primeira e anterior devem estar desabilitados', async () => {
      await renderizar(0, 14);

      expect(botao('First page').disabled).toBe(true);
      expect(botao('Previous page').disabled).toBe(true);
      expect(botao('Next page').disabled).toBe(false);
      expect(botao('Last page').disabled).toBe(false);
    });

    it('Na última página, próxima e última devem estar desabilitados', async () => {
      await renderizar(13, 14);

      expect(botao('First page').disabled).toBe(false);
      expect(botao('Previous page').disabled).toBe(false);
      expect(botao('Next page').disabled).toBe(true);
      expect(botao('Last page').disabled).toBe(true);
    });

    it('Numa página intermediária, todos os controles devem estar habilitados', async () => {
      await renderizar(6, 14);

      expect(Array.from(elemento().querySelectorAll('button')).some((cada) => cada.disabled)).toBe(
        false,
      );
    });
  });

  describe(`Método ${PaginacaoComponent.prototype.irParaPagina.name}`, () => {
    it.each([
      ['First page', 0],
      ['Previous page', 5],
      ['Page 8', 7],
      ['Next page', 7],
      ['Last page', 13],
    ])('Clique em "%s" deve emitir o índice 0-based %i', async (rotulo, esperado) => {
      await renderizar(6, 14);

      botao(rotulo).click();

      expect(emissoes).toEqual([esperado]);
    });

    it('Clique na página atual não deve emitir', async () => {
      await renderizar(6, 14);

      botao('Page 7').click();

      expect(emissoes).toEqual([]);
    });

    it('Botões desabilitados não devem emitir', async () => {
      await renderizar(0, 14);

      botao('First page').click();
      botao('Previous page').click();

      expect(emissoes).toEqual([]);
    });
  });
});
