---
name: conventions-front-end
description: Convenções de código e organização de projeto Front-end (nomenclatura, estrutura de pastas, testes, commits). Use ao gerar, revisar ou refatorar código Angular/TypeScript do 
---

# Convenções
Padrões de código e g organização do projeto Front-end.

## Nomenclatura

### Regras Gerais
- **Nomes de regras de negócio:** Português (BR)
- **Classes:** substantivos em PascalCase (Ex.: `Simulacao`, `FormaPagamento`)
- **Componentes/Serviços:** PascalCase com sufixo (Ex.: `SimulacaoComponent`, `FormaPagamentoComponent`, `NegociacaoService`)
- **Métodos:** verbos em camelCase, podem conter o substantivo (Ex.: `consultar`, `atualizarFormaPagamento`)
- **Variáveis e propriedades:** camelCase
- **Constantes fixas:** UPPER_SNAKE_CASE
- **Nomes descritivos:** evitar abreviações não óbvias

### Convenção de Métodos (Sinônimos)

Para manter consistência, use os seguintes sinônimos para ações similares:

| Função | Convenção |
|--------|-----------|
| Criar dado | `adicionar`, `definir`, `criar`, `salvar` |
| Consultar dado | `consultar`, `buscar`, `get` |
| Atualizar dado | `atualizar`, `set` |
| Destruir dado | `excluir`, `remover`, `deletar` |
| Listar dados | `listar`, `exibir` |
| Valor boleano | `is`, `has`, `exibir`, `hide`, `show` |
| Transformar objeto | `transformar`, `adapter`, `map` |
| EventEmitter | `nomeDaEntidadeEmitter` |

## Organização de Código

### Ordenação dentro de Classes

A ordem de propriedades e métodos dentro de uma classe deve ser:

1. Propriedades públicas (incluindo `@Input()`, `@Output()`)
2. Propriedades privadas
3. Construtor
4. Métodos de Ciclo de Vida (ngOnInit, ngOnChanges, ngOnDestroy, etc.)
5. Métodos públicos
6. Métodos privados
7. Getters/Setters

**Exemplo de código seguindo a convenção:**

```typescript
class NameComponent {
  @Input()
  propriedade!: number;

  @Input()
  set propriedade(value: string) {
    this._mensagem.set(value);
  }

  @Output()
  propriedade = EventEmitter();

  propriedade01!: number;
  propriedade02!: string;
  propriedade03 = signal(null);

  itensVisiveisNaLista: Signal<Lista[]> = computed(() => {
    return this.lista().slice(0, this.limiteExibicaoPadrao());
  });
  
  private itensVisiveisNaLista: Signal<Lista[]> = computed(() => {
    return this.lista().slice(0, this.limiteExibicaoPadrao());
  });

  private propriedade04 = signal(null);
  private propriedade05!: number;
  private propriedade06!: string;
  private readonly PROPRIEDADE_07!: string;

  constructor() { }

  ngOnInit(): void { }

  ngOnChanges(): void { }

  ngOnDestroy(): void { }

  metodo01(): void { }

  metodo02(): void { }

  private metodo03(): void { }

  private metodo04(): void { }

  private get consultar01(): string { return ''; }   

  set atualizar(valor: string) { }

  get consultar02(): string { return ''; }
}
```

**Nota:** A ordenação entre itens pode seguir ordem alfabética agrupando itens similares.

## Organização de Arquivos
- Um componente/classe por arquivo
- Agrupar por **feature/domínio**, não por tipo técnico
- Evitar pastas genéricas (como "utils") virando depósito de tudo

## Código
- **Funções curtas** com responsabilidade única (princípio SOLID);
- **Comentários:** explicar o "porquê", não o "o quê";
- **Testes:** cobrir mudanças com teste antes de considerar a tarefa concluída;
- **Complexidade:** abstrair e simplificar antes do template HTML.

## Serviços (Class)

### Serviço de API
- **Regra:** Todos os serviços de API devem ser criados no nível do **componente/módulo** para facilitar localização e manutenção
- **Exceção:** Se um serviço for utilizado por múltiplos componentes, deve estar em `api/` no contexto global
- **Padrão de nome:** `nome-do-api.api.ts` (Ex.: `carrinho.api.ts`)

### Serviço do Componente
- **Regra:** Cada componente deve ter um serviço dedicado para abstrair complexidade
- **Exceção:** Componentes muito simples podem não precisar de serviço
- **Padrão de nome:** `nome-do-componente.service.ts` (Ex.: `produto.service.ts`)

## Modelos de Dados (Model)

### Local de Armazenamento
- **Regra:** Modelos devem estar com o componente/serviço que os utiliza
- **Exceção:** Se utilizado por múltiplos componentes, deve estar em `model/` no contexto global

### Padrão de Nome
- **Modelo:** arquivo `nome-entidade.ts`, classe `NomeEntidade`
- **Enum:** arquivo `nome-entidade.enum.ts`, classe `NomeEntidadeEnum`
- **Const:** arquivo `nome-entidade.const.ts`, nome `NOME_ENTIDADE`

### Classe vs Interface
- **APIs:** use `class` ou quando precisar instanciar
- **Modelagens internas:** prefira `interface`
- **Princípio:** Simplificar e abstrair complexidade antes do template HTML

## Testes Unitários

### Nomenclatura
- Usar nomes dinâmicos para evitar retrabalho (Ex.: usando `ComponentName.name`)
- Descrever testes sempre em **Português (BR)**

**Exemplo do Padrão:**
```typescript
describe(`${ComponentName.name}`, () => {
  it(`${ComponentName.name}: Deve ser criado`, () => {
    expect(component).toBeTruthy();
  });

  it(`Método ${ComponentName.prototype.metodo.name} deve ser chamado`, () => {
    const spy = jest.spyOn(component, 'metodo');
    component.metodo();
    expect(spy).toHaveBeenCalled();
  });
});
```

## Commits
- Mensagens no padrão **Conventional Commits**: `feat:`, `fix:`, `refactor:`, `chore:`, etc.
