import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { environment } from '../../../../../environments/environment';
import { EstudioComVitorias } from '../../../../model/estudio-com-vitorias';
import { MENSAGEM_ERRO_PADRAO } from '../../../../shared/components/estado-requisicao/estado-requisicao.const';
import { TopEstudiosComponent } from './top-estudios.component';

const URL_ESTUDIOS = `${environment.apiBaseUrl}/movies/studiosWithWinCount`;

const ESTUDIOS: EstudioComVitorias[] = [
  { name: 'Warner Bros.', winCount: 5 },
  { name: 'Universal Studios', winCount: 2 },
  { name: 'Columbia Pictures', winCount: 6 },
  { name: 'United Artists', winCount: 4 },
  { name: 'Paramount Pictures', winCount: 6 },
];

describe(`${TopEstudiosComponent.name}`, () => {
  let fixture: ComponentFixture<TopEstudiosComponent>;
  let httpTesting: HttpTestingController;

  const elemento = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const linhas = (): HTMLTableRowElement[] => Array.from(elemento().querySelectorAll('tbody tr'));
  const estado = (): HTMLElement | null => elemento().querySelector('.estado-requisicao');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopEstudiosComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(TopEstudiosComponent);
    // Executa effects e detecção de mudanças sem esperar a requisição pendente do resource.
    TestBed.tick();
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it(`${TopEstudiosComponent.name}: Deve ser criado`, () => {
    expect(fixture.componentInstance).toBeTruthy();
    httpTesting.expectOne(URL_ESTUDIOS).flush({ studios: [] });
  });

  it('Deve exibir o título do painel e o cabeçalho da tabela', () => {
    const cabecalhos = Array.from(elemento().querySelectorAll('th'));

    expect(elemento().querySelector('h2')?.textContent?.trim()).toBe('Top 3 studios with winners');
    expect(cabecalhos.map((th) => th.textContent?.trim())).toEqual(['Name', 'Win Count']);
    expect(cabecalhos.every((th) => th.getAttribute('scope') === 'col')).toBe(true);
    expect(elemento().querySelector('caption')).not.toBeNull();

    httpTesting.expectOne(URL_ESTUDIOS).flush({ studios: [] });
  });

  it('Deve exibir "Loading..." enquanto aguarda a resposta', () => {
    expect(estado()?.textContent?.trim()).toBe('Loading...');
    expect(linhas()).toHaveLength(0);

    httpTesting.expectOne(URL_ESTUDIOS).flush({ studios: [] });
  });

  it('Deve renderizar no máximo 3 estúdios, em ordem decrescente de vitórias', async () => {
    httpTesting.expectOne(URL_ESTUDIOS).flush({ studios: ESTUDIOS });
    await fixture.whenStable();

    const conteudo = linhas().map((linha) =>
      Array.from(linha.querySelectorAll('td')).map((celula) => celula.textContent?.trim()),
    );

    expect(conteudo).toEqual([
      ['Columbia Pictures', '6'],
      ['Paramount Pictures', '6'],
      ['Warner Bros.', '5'],
    ]);
    expect(estado()).toBeNull();
  });

  it('Deve exibir a mensagem de erro quando a requisição falhar', async () => {
    httpTesting
      .expectOne(URL_ESTUDIOS)
      .flush(null, { status: 500, statusText: 'Internal Server Error' });
    await fixture.whenStable();

    expect(estado()?.getAttribute('role')).toBe('alert');
    expect(estado()?.textContent?.trim()).toBe(MENSAGEM_ERRO_PADRAO);
    expect(linhas()).toHaveLength(0);
  });

  it('Deve exibir o estado vazio quando não houver estúdios', async () => {
    httpTesting.expectOne(URL_ESTUDIOS).flush({ studios: [] });
    await fixture.whenStable();

    expect(estado()?.classList).toContain('estado-requisicao--vazio');
    expect(linhas()).toHaveLength(0);
  });
});
