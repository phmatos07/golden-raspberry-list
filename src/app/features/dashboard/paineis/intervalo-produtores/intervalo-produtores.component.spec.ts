import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { environment } from '../../../../../environments/environment';
import { RespostaIntervaloProdutores } from '../../../../model/resposta-intervalo-produtores';
import { MENSAGEM_ERRO_PADRAO } from '../../../../shared/components/estado-requisicao/estado-requisicao.const';
import { IntervaloProdutoresComponent } from './intervalo-produtores.component';

const URL_INTERVALOS = `${environment.apiBaseUrl}/movies/maxMinWinIntervalForProducers`;

const INTERVALOS: RespostaIntervaloProdutores = {
  max: [{ producer: 'Matthew Vaughn', interval: 13, previousWin: 2002, followingWin: 2015 }],
  min: [{ producer: 'Joel Silver', interval: 1, previousWin: 1990, followingWin: 1991 }],
};

describe(`${IntervaloProdutoresComponent.name}`, () => {
  let fixture: ComponentFixture<IntervaloProdutoresComponent>;
  let httpTesting: HttpTestingController;

  const elemento = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const grupos = (): HTMLElement[] =>
    Array.from(elemento().querySelectorAll('app-tabela-intervalo-produtores'));
  const subtitulos = (): (string | undefined)[] =>
    Array.from(elemento().querySelectorAll('h3')).map((h3) => h3.textContent?.trim());
  const celulasDoGrupo = (grupo: HTMLElement): (string | undefined)[][] =>
    Array.from(grupo.querySelectorAll('tbody tr')).map((linha) =>
      Array.from(linha.querySelectorAll('td')).map((celula) => celula.textContent?.trim()),
    );
  // Estado do painel (carregando/erro); o vazio de cada grupo fica dentro das tabelas.
  const estadoDoPainel = (): HTMLElement | null =>
    elemento().querySelector('.painel__corpo > app-estado-requisicao .estado-requisicao');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IntervaloProdutoresComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(IntervaloProdutoresComponent);
    // Executa effects e detecção de mudanças sem esperar a requisição pendente do resource.
    TestBed.tick();
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it(`${IntervaloProdutoresComponent.name}: Deve ser criado`, () => {
    expect(fixture.componentInstance).toBeTruthy();
    httpTesting.expectOne(URL_INTERVALOS).flush(INTERVALOS);
  });

  it('Deve exibir o título do painel', () => {
    expect(elemento().querySelector('h2')?.textContent?.trim()).toBe(
      'Producers with longest and shortest interval between wins',
    );
    httpTesting.expectOne(URL_INTERVALOS).flush(INTERVALOS);
  });

  it('Deve exibir "Loading..." e nenhuma tabela enquanto aguarda a resposta', () => {
    expect(estadoDoPainel()?.textContent?.trim()).toBe('Loading...');
    expect(grupos()).toHaveLength(0);

    httpTesting.expectOne(URL_INTERVALOS).flush(INTERVALOS);
  });

  it('Deve exibir as tabelas "Maximum" e "Minimum" com os produtores de cada grupo', async () => {
    httpTesting.expectOne(URL_INTERVALOS).flush(INTERVALOS);
    await fixture.whenStable();

    const [maximo, minimo] = grupos();

    expect(subtitulos()).toEqual(['Maximum', 'Minimum']);
    expect(celulasDoGrupo(maximo)).toEqual([['Matthew Vaughn', '13', '2002', '2015']]);
    expect(celulasDoGrupo(minimo)).toEqual([['Joel Silver', '1', '1990', '1991']]);
    expect(estadoDoPainel()).toBeNull();
  });

  it('Deve exibir todos os produtores quando houver empate no mesmo grupo', async () => {
    httpTesting.expectOne(URL_INTERVALOS).flush({
      ...INTERVALOS,
      min: [
        { producer: 'Joel Silver', interval: 1, previousWin: 1990, followingWin: 1991 },
        { producer: 'Bo Derek', interval: 1, previousWin: 1984, followingWin: 1985 },
      ],
    });
    await fixture.whenStable();

    expect(celulasDoGrupo(grupos()[1])).toEqual([
      ['Joel Silver', '1', '1990', '1991'],
      ['Bo Derek', '1', '1984', '1985'],
    ]);
  });

  it('Deve exibir a mensagem de erro e nenhuma tabela quando a requisição falhar', async () => {
    httpTesting
      .expectOne(URL_INTERVALOS)
      .flush(null, { status: 500, statusText: 'Internal Server Error' });
    await fixture.whenStable();

    expect(estadoDoPainel()?.getAttribute('role')).toBe('alert');
    expect(estadoDoPainel()?.textContent?.trim()).toBe(MENSAGEM_ERRO_PADRAO);
    expect(grupos()).toHaveLength(0);
  });
});
