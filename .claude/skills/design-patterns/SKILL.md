---
name: design-patterns
description: Diretrizes para reconhecer e aplicar design patterns de forma consciente. Use ao projetar, gerar, revisar ou refatorar código quando houver decisão de arquitetura ou repetição de lógica.
---

# Design Patterns

Use padrões de projeto quando resolvem um problema real do código — nunca como
exercício de estilo. Antes de aplicar um padrão, explique brevemente por que
ele resolve o problema em questão.

## Padrões mais relevantes

- **Strategy** — quando existem várias variações de um mesmo algoritmo/regra
  de negócio que mudam em tempo de execução (ex: cálculo de frete, validação).
- **Factory / Abstract Factory** — quando a criação de um objeto depende de
  condição/configuração e essa lógica se repete em vários lugares.
- **Adapter** — ao integrar uma lib externa ou API legada sem acoplar o
  restante do sistema à interface dela.
- **Observer** — para comunicação entre partes desacopladas (ex: eventos de
  estado, effects, pub/sub).
- **Decorator** — para adicionar comportamento a um objeto sem alterar sua
  classe original (ex: middlewares, interceptors).
- **Singleton** — use com cautela; prefira o mecanismo de DI do próprio
  framework (ex: providedIn: 'root' no Angular) em vez de implementar manualmente.

## Sinais de que falta um padrão

- Mesmo `if/else` ou `switch` de tipo repetido em múltiplos lugares → Strategy
  ou polimorfismo.
- Construção de objeto complexa espalhada pelo código → Factory/Builder.
- Classe que sabe demais sobre o que outras camadas fazem → revisar
  responsabilidade e considerar Observer/Mediator.

## Ao aplicar

Não introduza um padrão para um caso único e simples — isso é
over-engineering. Só justifique um padrão quando há variação real ou
repetição comprovada no código.
