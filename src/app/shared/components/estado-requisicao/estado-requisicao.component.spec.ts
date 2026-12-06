import { HttpErrorResponse } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ErroApi } from '../../../model/erro-api';
import { EstadoRequisicaoComponent } from './estado-requisicao.component';
import { MENSAGEM_ERRO_PADRAO } from './estado-requisicao.const';

describe(`${EstadoRequisicaoComponent.name}`, () => {
  let fixture: ComponentFixture<EstadoRequisicaoComponent>;

  const elemento = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const mensagem = (): HTMLElement | null => elemento().querySelector('.estado-requisicao');

  const definirEntradas = async (entradas: Record<string, unknown>): Promise<void> => {
    Object.entries(entradas).forEach(([nome, valor]) => fixture.componentRef.setInput(nome, valor));
    await fixture.whenStable();
  };

  const criarErroHttp = (corpo: unknown): HttpErrorResponse =>
    new HttpErrorResponse({ status: 400, statusText: 'Bad Request', error: corpo });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EstadoRequisicaoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EstadoRequisicaoComponent);
    await fixture.whenStable();
  });

  it(`${EstadoRequisicaoComponent.name}: Deve ser criado`, () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('Não deve renderizar nada quando nenhum estado estiver ativo', () => {
    expect(mensagem()).toBeNull();
  });

  it('Deve exibir "Loading..." com role="status" quando estiver carregando', async () => {
    await definirEntradas({ carregando: true });

    expect(mensagem()?.textContent?.trim()).toBe('Loading...');
    expect(mensagem()?.getAttribute('role')).toBe('status');
  });

  it('Deve exibir a mensagem do ErroApi com role="alert" quando o erro HTTP a trouxer', async () => {
    const erroApi: ErroApi = {
      status: 400,
      timestamp: '2026-12-06T12:00:00Z',
      message: 'Invalid year',
    };

    await definirEntradas({ erro: criarErroHttp(erroApi) });

    expect(mensagem()?.textContent?.trim()).toBe('Invalid year');
    expect(mensagem()?.getAttribute('role')).toBe('alert');
  });

  it('Deve exibir a mensagem genérica quando o erro HTTP não trouxer ErroApi', async () => {
    await definirEntradas({ erro: criarErroHttp({ detail: 'Formato ProblemDetail' }) });

    expect(mensagem()?.textContent?.trim()).toBe(MENSAGEM_ERRO_PADRAO);
  });

  it('Deve exibir a mensagem genérica quando a mensagem do ErroApi estiver vazia', async () => {
    await definirEntradas({ erro: criarErroHttp({ message: '   ' }) });

    expect(mensagem()?.textContent?.trim()).toBe(MENSAGEM_ERRO_PADRAO);
  });

  it('Deve exibir a mensagem genérica quando o erro não for HTTP', async () => {
    await definirEntradas({ erro: new Error('falha de rede') });

    expect(mensagem()?.textContent?.trim()).toBe(MENSAGEM_ERRO_PADRAO);
    expect(mensagem()?.getAttribute('role')).toBe('alert');
  });

  it('Deve exibir a mensagem de vazio padrão quando vazio', async () => {
    await definirEntradas({ vazio: true });

    expect(mensagem()?.textContent?.trim()).toBe('Nenhum dado encontrado');
    expect(mensagem()?.classList).toContain('estado-requisicao--vazio');
  });

  it('Deve exibir a mensagem de vazio personalizada', async () => {
    await definirEntradas({ vazio: true, mensagemVazio: 'No winners found for 1979' });

    expect(mensagem()?.textContent?.trim()).toBe('No winners found for 1979');
  });

  it('Deve priorizar carregando sobre erro e vazio', async () => {
    await definirEntradas({ carregando: true, erro: new Error('falha'), vazio: true });

    expect(elemento().querySelectorAll('.estado-requisicao')).toHaveLength(1);
    expect(mensagem()?.textContent?.trim()).toBe('Loading...');
  });

  it('Deve priorizar erro sobre vazio', async () => {
    await definirEntradas({ erro: new Error('falha'), vazio: true });

    expect(elemento().querySelectorAll('.estado-requisicao')).toHaveLength(1);
    expect(mensagem()?.getAttribute('role')).toBe('alert');
  });
});
