---
titulo: Recorrências lineares não homogêneas
parte: Parte II. Recorrências
material: Notas do Renato Carmo, unidade 22 (p. 89 a 100), Teorema 37. Exercícios: apêndice A.6.3
---

::: tente
f(0) = 0 e f(n) = 2f(n−1) + 1. Isso é "linear homogênea"? O que atrapalha? (Você já resolveu essa por iteração: é a de Hanói.)
:::

## Passo 1: o termo que sobra

Uma recorrência **não homogênea** tem um termo extra g(n) que não depende de f:

f(n) = a₁f(n−1) + … + aₖf(n−k) + g(n).

Em Hanói, g(n) = 1. O método da página anterior não funciona direto, porque rⁿ não satisfaz rⁿ = 2rⁿ⁻¹ + 1.

## Passo 2: a ideia do Teorema 37, "matar" o g(n)

Se o próprio g(n) satisfaz uma recorrência linear homogênea com polinômio G, então f satisfaz uma homogênea com polinômio

G × (polinômio da parte homogênea de f).

Depois disso é só a receita da página anterior.

Tabela de polinômios para os g(n) mais comuns:

| g(n) | g satisfaz | G |
| --- | --- | --- |
| constante c | g(n) = g(n−1) | X − 1 |
| c·rⁿ | g(n) = r·g(n−1) | X − r |
| polinômio de grau d em n | (é mais longa) | (X − 1)ᵈ⁺¹ |
| polinômio de grau d vezes rⁿ | | (X − r)ᵈ⁺¹ |

## Passo 3: Hanói pelo método

f(n) = 2f(n−1) + 1.

- Parte homogênea: f(n) = 2f(n−1), polinômio X − 2.
- g(n) = 1, constante: G = X − 1.
- f satisfaz uma homogênea com polinômio (X − 1)(X − 2).
- Raízes 1 e 2: f(n) = c₁·1ⁿ + c₂·2ⁿ = c₁ + c₂2ⁿ.

Condições: precisamos de **duas** (o polinômio tem grau 2). Temos f(0) = 0 e calculamos f(1) = 2·0 + 1 = 1.

- n = 0: c₁ + c₂ = 0
- n = 1: c₁ + 2c₂ = 1

c₂ = 1, c₁ = −1. f(n) = 2ⁿ − 1. O mesmo da iteração.

::: cuidado
Esquecer de calcular a condição inicial extra. O polinômio aumentou de grau, então você precisa de mais condições do que a recorrência original deu. Calcule-as **pela recorrência original**.
:::

::: pergunta
Resolva f(0) = 1, f(n) = 3f(n−1) + 2ⁿ.
::: resposta
- Homogênea: X − 3. g(n) = 2ⁿ: G = X − 2. Polinômio: (X − 2)(X − 3).
- f(n) = c₁2ⁿ + c₂3ⁿ.
- f(0) = 1; f(1) = 3·1 + 2 = 5.
- n = 0: c₁ + c₂ = 1. n = 1: 2c₁ + 3c₂ = 5. Então c₂ = 3, c₁ = −2.
- f(n) = 3ⁿ⁺¹ − 2ⁿ⁺¹.

Conferindo n = 2: recorrência 3·5 + 4 = 19; fórmula 27 − 8 = 19.
:::

## Passo 4: quando a raiz se repete

f(0) = 0, f(n) = 2f(n−1) + 2ⁿ.

- Homogênea: X − 2. g(n) = 2ⁿ: G = X − 2. Polinômio: (X − 2)².
- Raiz 2 dupla: f(n) = c₁2ⁿ + c₂n2ⁿ.
- f(0) = 0; f(1) = 0 + 2 = 2.
- n = 0: c₁ = 0. n = 1: 2c₂ = 2, c₂ = 1.
- f(n) = n2ⁿ.

::: pergunta
Confira f(n) = n2ⁿ com n = 2 e n = 3, pela recorrência.
::: resposta
f(2) = 2·2 + 4 = 8 = 2·2². f(3) = 2·8 + 8 = 24 = 3·2³. Confere.
:::

::: pergunta
Que polinômio característico tem f(n) = f(n−1) + n?
::: resposta
Homogênea: X − 1. g(n) = n é polinômio de grau 1: G = (X − 1)². Total: (X − 1)³. Raiz 1 tripla: f(n) = c₁ + c₂n + c₃n². Faz sentido: a resposta n(n+1)/2 é um polinômio de grau 2.
:::

::: caderno
Copie a tabela do Passo 2 com seus próprios exemplos de g(n) em cada linha.
:::

::: resumo
- Não homogênea = homogênea + g(n).
- Ache G (o polinômio que g satisfaz) e multiplique pelo polinômio da parte homogênea.
- Constante: X − 1. rⁿ: X − r. Polinômio de grau d: (X − 1)ᵈ⁺¹.
- Calcule as condições iniciais extras pela recorrência original.
:::
