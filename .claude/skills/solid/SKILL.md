---
name: solid
description: Princípios SOLID a aplicar em qualquer geração, revisão ou refatoração de código. Use sempre que for escrever ou revisar código orientado a objetos/TypeScript.
---

# SOLID

Aplique estes princípios ao gerar, revisar ou refatorar código. Se uma mudança
solicitada violar algum deles, sinalize isso antes de aplicar.

## S — Single Responsibility
- Cada classe/módulo/função deve ter um único motivo para mudar.
- Se um arquivo mistura responsabilidades (ex: lógica de negócio + acesso a
  dados + apresentação), sugira separar.

## O — Open/Closed
- Prefira extensão (novas classes, novas implementações de interface) a
  modificar código existente que já funciona e está testado.
- Use composição, interfaces e injeção de dependência para permitir extensão
  sem alterar o comportamento atual.

## L — Liskov Substitution
- Uma subclasse/implementação deve poder substituir sua base sem quebrar o
  comportamento esperado por quem consome.
- Evite subclasses que lançam exceção ou ignoram parte do contrato da base.

## I — Interface Segregation
- Prefira várias interfaces pequenas e específicas a uma interface genérica
  que força implementações a métodos que elas não usam.

## D — Dependency Inversion
- Módulos de alto nível não devem depender de módulos de baixo nível
  diretamente — ambos devem depender de abstrações.
- Injete dependências (via construtor, DI do framework) em vez de instanciar
  diretamente dentro da classe.

## Ao aplicar
Não force SOLID onde isso adiciona complexidade sem benefício real (protótipo,
script pequeno). Priorize legibilidade e simplicidade sobre dogma.
