import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FiltroVencedorEnum } from '../filtro-vencedor.enum';
import { FiltroVencedorComponent } from './filtro-vencedor.component';

describe(`${FiltroVencedorComponent.name}`, () => {
  let fixture: ComponentFixture<FiltroVencedorComponent>;
  let emissoes: FiltroVencedorEnum[];

  const select = (): HTMLSelectElement =>
    (fixture.nativeElement as HTMLElement).querySelector('select') as HTMLSelectElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltroVencedorComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FiltroVencedorComponent);
    emissoes = [];
    fixture.componentInstance.vencedorAlteradoEmitter.subscribe((valor) => emissoes.push(valor));
    await fixture.whenStable();
  });

  it(`${FiltroVencedorComponent.name}: Deve ser criado`, () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('Deve ter nome acessível e as opções "Yes/No", "Yes" e "No", nessa ordem', () => {
    const opcoes = Array.from(select().options).map((opcao) => opcao.textContent?.trim());

    expect(select().getAttribute('aria-label')).toBe('Filter by winner');
    expect(opcoes).toEqual(['Yes/No', 'Yes', 'No']);
  });

  it('Deve iniciar com "Yes/No" selecionado e sem emitir', () => {
    expect(select().value).toBe(FiltroVencedorEnum.TODOS);
    expect(select().selectedOptions[0].textContent?.trim()).toBe('Yes/No');
    expect(emissoes).toEqual([]);
  });

  it.each([
    [FiltroVencedorEnum.SIM, 'Yes'],
    [FiltroVencedorEnum.NAO, 'No'],
    [FiltroVencedorEnum.TODOS, 'Yes/No'],
  ])(
    `Método ${FiltroVencedorComponent.prototype.selecionar.name} deve emitir %s ao escolher "%s"`,
    (valor) => {
      select().value = valor;
      select().dispatchEvent(new Event('change'));

      expect(emissoes).toEqual([valor]);
    },
  );
});
