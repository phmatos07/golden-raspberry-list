import { HttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { appConfig } from './app.config';

describe('appConfig', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: appConfig.providers });
  });

  it('Deve disponibilizar o HttpClient', () => {
    expect(TestBed.inject(HttpClient)).toBeInstanceOf(HttpClient);
  });

  it('Deve registrar as rotas da aplicação no Router', () => {
    const caminhos = TestBed.inject(Router).config.map((rota) => rota.path);

    expect(caminhos).toEqual(['', 'dashboard', 'lista', '**']);
  });
});
