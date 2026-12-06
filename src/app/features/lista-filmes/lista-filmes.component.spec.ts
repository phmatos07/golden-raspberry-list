import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaFilmesComponent } from './lista-filmes.component';

describe(`${ListaFilmesComponent.name}`, () => {
  let fixture: ComponentFixture<ListaFilmesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaFilmesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaFilmesComponent);
    await fixture.whenStable();
  });

  it(`${ListaFilmesComponent.name}: Deve ser criado`, () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('Deve exibir o título "List movies"', () => {
    const titulo = (fixture.nativeElement as HTMLElement).querySelector('h1');

    expect(titulo?.textContent?.trim()).toBe('List movies');
  });
});
