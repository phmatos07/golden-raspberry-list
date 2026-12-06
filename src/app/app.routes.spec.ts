import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { ListaFilmesComponent } from './features/lista-filmes/lista-filmes.component';

describe('Rotas da aplicação', () => {
  let harness: RouterTestingHarness;
  let router: Router;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      // O dashboard carrega painéis que dependem de HttpClient.
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });

    harness = await RouterTestingHarness.create();
    router = TestBed.inject(Router);
  });

  it('Deve redirecionar a rota vazia para /dashboard', async () => {
    await harness.navigateByUrl('', DashboardComponent);

    expect(router.url).toBe('/dashboard');
  });

  it('Deve renderizar o DashboardComponent em /dashboard com o título da página', async () => {
    const componente = await harness.navigateByUrl('/dashboard', DashboardComponent);

    expect(componente).toBeInstanceOf(DashboardComponent);
    expect(TestBed.inject(Title).getTitle()).toBe('Dashboard | Golden Raspberry Awards');
  });

  it('Deve renderizar o ListaFilmesComponent em /lista com o título da página', async () => {
    const componente = await harness.navigateByUrl('/lista', ListaFilmesComponent);

    expect(componente).toBeInstanceOf(ListaFilmesComponent);
    expect(router.url).toBe('/lista');
    expect(TestBed.inject(Title).getTitle()).toBe('List | Golden Raspberry Awards');
  });

  it('Deve redirecionar uma rota desconhecida para /dashboard', async () => {
    await harness.navigateByUrl('/qualquer-coisa', DashboardComponent);

    expect(router.url).toBe('/dashboard');
  });
});
