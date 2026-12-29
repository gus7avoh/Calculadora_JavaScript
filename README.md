# Calculadora em JavaScript

Projetos de estudo com HTML, CSS e JavaScript puro. O principal é uma calculadora para o navegador.

## Projetos

| Pasta | Conteúdo | Situação |
| --- | --- | --- |
| `calculadora/` | Calculadora com operações básicas, decimais e parênteses | Funcional |
| `calculo_orçamento/` | Primeira versão da tela de orçamento para festas | Somente a interface |
| `teste/` | Testes de código | Rascunho |

O orçamento para festas continuou em um repositório próprio: [budget_calculation](https://github.com/gus7avoh/budget_calculation).

## Como executar

```bash
git clone https://github.com/gus7avoh/Calculadora_JavaScript.git
cd Calculadora_JavaScript
```

Abra o arquivo `calculadora/index.html` no navegador.

## Como funciona a calculadora

Cada botão adiciona um elemento a uma pilha, que é mostrada no visor. Ao pressionar o botão de igual, a expressão é avaliada; se for inválida, um aviso aparece e o visor é limpo.

O cálculo usa `eval()`, uma solução simples para estudo, mas que não é recomendada em aplicações reais.

## Autor

**Gustavo Henrique Alves Maciel** · [GitHub](https://github.com/gus7avoh) · [LinkedIn](https://www.linkedin.com/in/gustavoham/)
