---
titulo: Aproximação assintótica (≈)
parte: Parte I. Indução
material: Notas do Renato Carmo, unidade 4 (p. 12), Teorema 7. Exercícios: apêndice A.3
---

::: tente
Um algoritmo faz n² + 100n operações. Para n = 1.000.000, que porcentagem do total vem do "+ 100n"? Faça a conta aproximada.
:::

## Passo 1: o que importa quando n é grande

Com n = 1.000.000:

- n² = 1.000.000.000.000 (10¹²)
- 100n = 100.000.000 (10⁸)

O "+ 100n" é 10⁸ / 10¹² = 0,0001 = **0,01%** do n². Para n grande, n² + 100n "é praticamente" n². A aproximação assintótica dá um sentido exato para esse "praticamente".

## Passo 2: a definição

f(n) ≈ g(n) ("f é aproximadamente igual a g") quando

lim (n → ∞) f(n)/g(n) = 1.

Ou seja: a **razão** entre as duas vai para 1. Não é a diferença que vai para zero.

::: pergunta
Mostre que n² + 100n ≈ n².
::: resposta
(n² + 100n)/n² = 1 + 100/n, que vai para 1 quando n → ∞. Logo n² + 100n ≈ n².
:::

::: pergunta
É verdade que 2n² ≈ n²? E que n² + n ≈ n² + 1000n?
::: resposta
2n² ≈ n²: **não**. A razão é 2, não 1. A aproximação assintótica guarda a constante da frente (diferente do O grande, que você verá em Algoritmos, onde 2n² e n² são "da mesma ordem").

n² + n ≈ n² + 1000n: **sim**. A razão é (n² + n)/(n² + 1000n) = (1 + 1/n)/(1 + 1000/n) → 1.
:::

::: cuidado
f ≈ g **não** quer dizer que f − g → 0. Exemplo: n² + n ≈ n², mas a diferença é n, que vai para o infinito. O que vai para zero é o **erro relativo**.
:::

## Passo 3: o mesmo, escrito com o erro relativo (Teorema 7)

f(n) ≈ g(n) se e só se dá para escrever

f(n) = g(n)·(1 + ε(n)), com ε(n) → 0.

O ε(n) é o "erro percentual" de usar g no lugar de f. No exemplo, ε(n) = 100/n: com n = 10⁶, o erro é 0,01%.

## Passo 4: a regra prática para polinômios e afins

Para achar um g simples com f ≈ g:

1. Identifique o termo que **cresce mais rápido**.
2. Fique com ele, **com a constante**.

A escala de crescimento, do mais lento ao mais rápido:

constante < lg n < √n < n < n lg n < n² < n³ < 2ⁿ < n!

::: pergunta
Ache um g simples com f ≈ g para:

1. f(n) = 3n³ − 5n² + 7
2. f(n) = n lg n + 4n
3. f(n) = 2ⁿ + n¹⁰
::: resposta
1. 3n³ (a razão é 1 − 5/(3n) + 7/(3n³) → 1).
2. n lg n (a razão é 1 + 4/lg n → 1, só que **devagar**: com n = 1024, lg n = 10 e o erro ainda é 40%).
3. 2ⁿ (exponencial ganha de qualquer polinômio, embora para n pequeno o n¹⁰ seja muito maior).
:::

::: pergunta
A soma 1 + 2 + … + n é aproximadamente igual a quê?
::: resposta
n(n+1)/2 = n²/2 + n/2 ≈ n²/2.
:::

## Passo 5: por que isso aparece em computação

Quando você conta quantas operações um algoritmo faz, sai uma expressão feia, como ⌊lg n⌋ + 1 ou n(n − 1)/2. A aproximação assintótica diz qual parte manda: "o algoritmo faz cerca de n²/2 comparações". As provas de Discreta costumam pedir exatamente isso depois de uma contagem.

::: caderno
Escreva com suas palavras a diferença entre "a diferença vai para zero" e "a razão vai para 1". Use o exemplo de n² + n e n².
:::

::: resumo
- f ≈ g quando f/g → 1.
- Equivalente: f = g(1 + ε) com ε → 0 (ε é o erro relativo).
- Guarde o termo que cresce mais rápido, com a constante.
- 2n² não é ≈ n² (razão 2).
:::
