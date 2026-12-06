import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';

describe(`${DashboardComponent.name}`, () => {
  let fixture: ComponentFixture<DashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    await fixture.whenStable();
  });

  it(`${DashboardComponent.name}: Deve ser criado`, () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('Deve exibir o título "Dashboard"', () => {
    const titulo = (fixture.nativeElement as HTMLElement).querySelector('h1');

    expect(titulo?.textContent?.trim()).toBe('Dashboard');
  });
});
