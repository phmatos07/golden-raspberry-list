import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { environment } from '../../../../../environments/environment';
import { Filme } from '../../../../model/filme';
import { MENSAGEM_ERRO_PADRAO } from '../../../../shared/components/estado-requisicao/estado-requisicao.const';
import { ANO_ATUAL } from '../../../../shared/services/validacao-ano/ano-atual.token';
import { VencedoresPorAnoComponent } from './vencedores-por-ano.component';

const URL_VENCEDORES = `${environment.apiBaseUrl}/movies/winnersByYear`;

const criarFilme = (id: number, year: number, title: string): Filme => ({
  id,
  year,
  title,
  studios: [],
  producers: [],
  winner: true,
});

const VENCEDORES_1990: Filme[] = [
  criarFilme(10, 1990, "Ghosts Can't Do It"),
  criarFilme(11, 1990, 'The Adventures of Ford Fairlane'),
];

describe(`${VencedoresPorAnoComponent.name}`, () => {
  let fixture: ComponentFixture<VencedoresPorAnoComponent>;
  let httpTesting: HttpTestingController;

  const elemento = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const campo = (): HTMLInputElement => elemento().querySelector('input') as HTMLInputElement;
  const formulario = (): HTMLFormElement => elemento().querySelector('form') as HTMLFormElement;
  const botao = (): HTMLButtonElement => elemento().querySelector('button') as HTMLButtonElement;
  const erroValidacao = (): HTMLElement | null =>
    elemento().querySelector('.vencedores-por-ano__erro-validacao');
  const estado = (): HTMLElement | null => elemento().querySelector('.estado-requisicao');
  const linhas = (): (string | undefined)[][] =>
    Array.from(elemento().querySelectorAll('tbody tr')).map((linha) =>
      Array.from(linha.querySelectorAll('td')).map((celula) => celula.textContent?.trim()),
    );

  const digitar = (valor: string): void => {
    campo().value = valor;
    campo().dispatchEvent(new Event('input'));
  };

  const sairDoCampo = async (): Promise<void> => {
    campo().dispatchEvent(new Event('blur'));
    await fixture.whenStable();
  };

  const esperarValidacaoVisivel = (mensagem: string): void => {
    const erro = erroValidacao();

    expect(erro?.textContent?.trim()).toBe(mensagem);
    expect(campo().getAttribute('aria-describedby')).toBe(erro?.id);
    expect(campo().getAttribute('aria-invalid')).toBe('true');
  };

  const esperarSemValidacao = (): void => {
    expect(erroValidacao()).toBeNull();
    expect(campo().hasAttribute('aria-describedby')).toBe(false);
    expect(campo().hasAttribute('aria-invalid')).toBe(false);
  };

  /** Pressionar Enter num campo de formulário com botão submit dispara o evento `submit`. */
  const enviar = async (): Promise<void> => {
    formulario().dispatchEvent(new Event('submit', { cancelable: true }));
    TestBed.tick();
    await Promise.resolve();
    TestBed.tick();
  };

  const buscarUrl = (ano: number) =>
    httpTesting.expectOne(
      (requisicao) =>
        requisicao.url === URL_VENCEDORES && requisicao.params.get('year') === String(ano),
    );

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VencedoresPorAnoComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ANO_ATUAL, useValue: 2026 },
      ],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(VencedoresPorAnoComponent);
    await fixture.whenStable();
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it(`${VencedoresPorAnoComponent.name}: Deve ser criado`, () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('Deve exibir título, campo com label e placeholder e botão de busca acessível', () => {
    const label = elemento().querySelector('label');

    expect(elemento().querySelector('h2')?.textContent?.trim()).toBe('List movie winners by year');
    expect(campo().type).toBe('number');
    expect(campo().placeholder).toBe('Search by year');
    expect(label?.textContent?.trim()).toBe('Search by year');
    expect(label?.getAttribute('for')).toBe(campo().id);
    expect(botao().type).toBe('submit');
    expect(botao().getAttribute('aria-label')).toBe('Search');
    expect(botao().querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('Estado inicial: cabeçalho Id/Year/Title sem linhas, sem mensagens e sem requisição', () => {
    const cabecalhos = Array.from(elemento().querySelectorAll('th')).map((th) =>
      th.textContent?.trim(),
    );

    expect(cabecalhos).toEqual(['Id', 'Year', 'Title']);
    expect(linhas()).toHaveLength(0);
    expect(estado()).toBeNull();
    expect(erroValidacao()).toBeNull();
    httpTesting.expectNone(() => true);
  });

  it('Deve buscar com o ano informado (submit por botão ou Enter) e renderizar as linhas', async () => {
    digitar('1990');
    await enviar();

    expect(estado()?.textContent?.trim()).toBe('Loading...');

    buscarUrl(1990).flush(VENCEDORES_1990);
    await fixture.whenStable();

    expect(linhas()).toEqual([
      ['10', '1990', "Ghosts Can't Do It"],
      ['11', '1990', 'The Adventures of Ford Fairlane'],
    ]);
    expect(estado()).toBeNull();
  });

  it.each([
    ['vazio', '', 'Enter a year to search.'],
    ['com menos de 4 dígitos', '999', 'The year must have at least 4 digits.'],
    ['com mais de 4 dígitos', '19900', 'The year must have at most 4 digits.'],
    ['acima do ano atual', '2200', 'Enter a year between 1000 and 2026.'],
    ['não inteiro', '1990.5', 'Enter a whole year, without decimals.'],
  ])(
    'Ano %s no submit: não deve buscar e deve exibir a validação',
    async (_caso, valor, mensagem) => {
      digitar(valor);
      await enviar();
      await fixture.whenStable();

      esperarValidacaoVisivel(mensagem);
      httpTesting.expectNone(() => true);
    },
  );

  it('Não deve exibir a validação enquanto o usuário digita', async () => {
    digitar('999');
    await fixture.whenStable();

    esperarSemValidacao();
  });

  it('Deve exibir a validação ao sair do campo preenchido, sem buscar', async () => {
    digitar('999');
    await sairDoCampo();

    esperarValidacaoVisivel('The year must have at least 4 digits.');
    httpTesting.expectNone(() => true);
  });

  it('Não deve exibir a validação ao sair do campo vazio', async () => {
    await sairDoCampo();

    esperarSemValidacao();
  });

  it('Nova digitação deve limpar a validação exibida, mesmo com valor ainda inválido', async () => {
    digitar('999');
    await sairDoCampo();
    digitar('99');
    await fixture.whenStable();

    esperarSemValidacao();
  });

  it('Ano entre 1000 e 1899 deve ser válido e buscar', async () => {
    digitar('1950');
    await enviar();

    esperarSemValidacao();
    buscarUrl(1950).flush([]);
    await fixture.whenStable();
  });

  it('Deve exibir "No winners found for <ano>" quando a busca não tiver resultados', async () => {
    digitar('1979');
    await enviar();
    buscarUrl(1979).flush([]);
    await fixture.whenStable();

    expect(linhas()).toHaveLength(0);
    expect(estado()?.textContent?.trim()).toBe('No winners found for 1979');
  });

  it('Deve exibir a mensagem de erro quando a requisição falhar', async () => {
    digitar('1990');
    await enviar();
    buscarUrl(1990).flush(null, { status: 500, statusText: 'Internal Server Error' });
    await fixture.whenStable();

    expect(estado()?.getAttribute('role')).toBe('alert');
    expect(estado()?.textContent?.trim()).toBe(MENSAGEM_ERRO_PADRAO);
    expect(linhas()).toHaveLength(0);
  });

  it('Nova busca deve substituir o resultado anterior', async () => {
    digitar('1990');
    await enviar();
    buscarUrl(1990).flush(VENCEDORES_1990);
    await fixture.whenStable();

    digitar('2019');
    await enviar();
    buscarUrl(2019).flush([criarFilme(200, 2019, 'Cats')]);
    await fixture.whenStable();

    expect(linhas()).toEqual([['200', '2019', 'Cats']]);
  });
});
