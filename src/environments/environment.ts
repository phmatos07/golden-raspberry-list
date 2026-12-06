/**
 * Variáveis de ambiente de PRODUÇÃO (padrão do `ng build`).
 *
 * Em `ng serve` / `--configuration development`, este arquivo é substituído por
 * `environment.development.ts` (ver `fileReplacements` no `angular.json`).
 * Numa esteira de CI/CD, os valores podem ser gerados ou sobrescritos antes do build.
 */
export const environment = {
  production: true,
  apiBaseUrl: 'https://challenge.outsera.tech/api',
};
