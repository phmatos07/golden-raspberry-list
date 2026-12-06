import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { environment } from '../../../../../environments/environment';
import { AnoComVencedores } from '../../../../model/ano-com-vencedores';
import { MENSAGEM_ERRO_PADRAO } from '../../../../shared/components/estado-requisicao/estado-requisicao.const';
import { AnosMultiplosVencedoresComponent } from './anos-multiplos-vencedores.component';

const URL_ANOS = `${environment.apiBaseUrl}/movies/yearsWithMultipleWinners`;

const ANOS: AnoComVencedores[] = [
  { year: 1986, winnerCount: 2 },
  { year: 1990, winnerCount: 2 },
  { year: 2015, winnerCount: 2 },
];

describe(`${AnosMultiplosVencedoresComponent.name}`, () => {
  let fixture: ComponentFixture<AnosMultiplosVencedoresComponent>;
  let httpTesting: HttpTestingController;

  const elemento = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const linhas = (): HTMLTableRowElement[] => Array.from(elemento().querySelectorAll('tbody tr'));
  const estado = (): HTMLElement | null => elemento().querySelector('.estado-requisicao');

  /** Executa effects e detecção de mudanças sem esperar a requisição pendente do resource. */
  const atualizar = (): void => {
    TestBed.tick();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnosMultiplosVencedoresComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(AnosMultiplosVencedoresComponent);
    atualizar();
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it(`${AnosMultiplosVencedoresComponent.name}: Deve ser criado`, () => {
    expect(fixture.componentInstance).toBeTruthy();
    httpTesting.expectOne(URL_ANOS).flush({ years: [] });
  });

  it('Deve exibir o título do painel e o cabeçalho da tabela', () => {
    const cabecalhos = Array.from(elemento().querySelectorAll('th')).map((th) =>
      th.textContent?.trim(),
    );

    expect(elemento().querySelector('h2')?.textContent?.trim()).toBe(
      'List years with multiple winners',
    );
    expect(cabecalhos).toEqual(['Year', 'Win Count']);
    expect(
      Array.from(elemento().querySelectorAll('th')).every(
        (th) => th.getAttribute('scope') === 'col',
      ),
    ).toBe(true);
    expect(elemento().querySelector('caption')).not.toBeNull();

    httpTesting.expectOne(URL_ANOS).flush({ years: [] });
  });

  it('Deve exibir "Loading..." enquanto aguarda a resposta', () => {
    expect(estado()?.textContent?.trim()).toBe('Loading...');
    expect(linhas()).toHaveLength(0);

    httpTesting.expectOne(URL_ANOS).flush({ years: [] });
  });

  it('Deve renderizar uma linha por ano retornado', async () => {
    httpTesting.expectOne(URL_ANOS).flush({ years: ANOS });
    await fixture.whenStable();

    const conteudo = linhas().map((linha) =>
      Array.from(linha.querySelectorAll('td')).map((celula) => celula.textContent?.trim()),
    );

    expect(conteudo).toEqual([
      ['1986', '2'],
      ['1990', '2'],
      ['2015', '2'],
    ]);
    expect(estado()).toBeNull();
  });

  it('Deve exibir a mensagem de erro quando a requisição falhar', async () => {
    httpTesting
      .expectOne(URL_ANOS)
      .flush(null, { status: 500, statusText: 'Internal Server Error' });
    await fixture.whenStable();

    expect(estado()?.getAttribute('role')).toBe('alert');
    expect(estado()?.textContent?.trim()).toBe(MENSAGEM_ERRO_PADRAO);
    expect(linhas()).toHaveLength(0);
  });

  it('Deve exibir a mensagem do ErroApi quando a API a enviar', async () => {
    httpTesting
      .expectOne(URL_ANOS)
      .flush(
        { status: 500, timestamp: '2026-12-06T12:00:00Z', message: 'Service unavailable' },
        { status: 500, statusText: 'Internal Server Error' },
      );
    await fixture.whenStable();

    expect(estado()?.textContent?.trim()).toBe('Service unavailable');
  });

  it('Deve exibir o estado vazio quando não houver anos', async () => {
    httpTesting.expectOne(URL_ANOS).flush({ years: [] });
    await fixture.whenStable();

    // O texto é o padrão do EstadoRequisicaoComponent; aqui importa só que o estado vazio apareça.
    expect(estado()?.classList).toContain('estado-requisicao--vazio');
    expect(linhas()).toHaveLength(0);
  });
});
