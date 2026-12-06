import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProdutorComIntervalo } from '../../../../../model/produtor-com-intervalo';
import { TabelaIntervaloProdutoresComponent } from './tabela-intervalo-produtores.component';

describe(`${TabelaIntervaloProdutoresComponent.name}`, () => {
  const PRODUTORES: ProdutorComIntervalo[] = [
    { producer: 'Matthew Vaughn', interval: 13, previousWin: 2002, followingWin: 2015 },
    { producer: 'Joel Silver', interval: 13, previousWin: 1990, followingWin: 2003 },
  ];

  let fixture: ComponentFixture<TabelaIntervaloProdutoresComponent>;

  const elemento = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const linhas = (): HTMLTableRowElement[] => Array.from(elemento().querySelectorAll('tbody tr'));

  const renderizar = async (produtores: ProdutorComIntervalo[]): Promise<void> => {
    fixture.componentRef.setInput('titulo', 'Maximum');
    fixture.componentRef.setInput('produtores', produtores);
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabelaIntervaloProdutoresComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TabelaIntervaloProdutoresComponent);
  });

  it(`${TabelaIntervaloProdutoresComponent.name}: Deve ser criado`, async () => {
    await renderizar(PRODUTORES);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('Deve aplicar a classe do bloco BEM no elemento hospedeiro', async () => {
    await renderizar(PRODUTORES);

    expect(elemento().classList).toContain('tabela-intervalo-produtores');
  });

  it('Deve exibir o subtítulo e ligá-lo à tabela via aria-labelledby', async () => {
    await renderizar(PRODUTORES);

    const titulo = elemento().querySelector('h3');

    expect(titulo?.textContent?.trim()).toBe('Maximum');
    expect(elemento().querySelector('table')?.getAttribute('aria-labelledby')).toBe(titulo?.id);
  });

  it('Deve exibir as colunas Producer, Interval, Previous Year e Following Year', async () => {
    await renderizar(PRODUTORES);

    const cabecalhos = Array.from(elemento().querySelectorAll('th'));

    expect(cabecalhos.map((th) => th.textContent?.trim())).toEqual([
      'Producer',
      'Interval',
      'Previous Year',
      'Following Year',
    ]);
    expect(cabecalhos.every((th) => th.getAttribute('scope') === 'col')).toBe(true);
  });

  it('Deve renderizar uma linha por produtor com os 4 valores', async () => {
    await renderizar(PRODUTORES);

    const conteudo = linhas().map((linha) =>
      Array.from(linha.querySelectorAll('td')).map((celula) => celula.textContent?.trim()),
    );

    expect(conteudo).toEqual([
      ['Matthew Vaughn', '13', '2002', '2015'],
      ['Joel Silver', '13', '1990', '2003'],
    ]);
    expect(elemento().querySelector('.estado-requisicao')).toBeNull();
  });

  it('Deve exibir a mensagem de vazio quando não houver produtores', async () => {
    await renderizar([]);

    const estado = elemento().querySelector('.estado-requisicao');

    expect(linhas()).toHaveLength(0);
    expect(estado?.classList).toContain('estado-requisicao--vazio');
    expect(estado?.textContent?.trim()).toBe('No producers found');
  });

  it('Deve gerar ids de subtítulo únicos por instância', async () => {
    await renderizar(PRODUTORES);
    const outra = TestBed.createComponent(TabelaIntervaloProdutoresComponent);

    expect(outra.componentInstance.idTitulo).not.toBe(fixture.componentInstance.idTitulo);
  });
});
