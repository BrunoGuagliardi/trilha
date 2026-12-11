---
titulo: Recorrências resolvidas por iteração
parte: Parte II. Recorrências
material: Notas do Renato Carmo, unidades 18 e 19 (p. 57 a 76), Teorema 29. Exercícios: apêndice A.6.1
---

::: tente
Um algoritmo, para resolver um problema de tamanho n, faz n operações e depois chama a si mesmo com tamanho n − 1. Com tamanho 0, não faz nada. Quantas operações faz no total com n = 5? E com n qualquer?
:::

## Passo 1: o que é uma recorrência

Uma recorrência define f(n) a partir de valores anteriores, mais condições iniciais. É uma descrição recursiva, e o objetivo agora é achar uma **fórmula fechada**: uma expressão que calcula f(n) direto, sem recursão.

## Passo 2: resolver "abrindo" (iteração)

O algoritmo do "Antes de ler, tente": f(0) = 0 e f(n) = f(n − 1) + n.

Abra uma vez, duas, três, até ver o padrão:

f(n) = f(n − 1) + n
= f(n − 2) + (n − 1) + n
= f(n − 3) + (n − 2) + (n − 1) + n
= …
= f(n − k) + (n − k + 1) + … + n

Pare quando chegar na condição inicial: k = n.

f(n) = f(0) + 1 + 2 + … + n = n(n + 1)/2.

::: pergunta
Então, com n = 5, quantas operações?
::: resposta
5·6/2 = 15 (5 + 4 + 3 + 2 + 1).
:::

O roteiro é sempre:

1. Abra até ver o padrão depois de k passos.
2. Escreva o padrão em função de k (com um somatório, em geral).
3. Escolha o k que leva à condição inicial.
4. Resolva o somatório.
5. **Confira** com valores pequenos (e, para ter certeza, prove por indução).

## Passo 3: quando o tamanho cai pela metade

f(1) = 0 e f(n) = f(⌊n/2⌋) + 1 para n > 1.

Abrindo, com a ajuda de ⌊⌊n/2⌋/2⌋ = ⌊n/4⌋:

f(n) = f(⌊n/2⌋) + 1 = f(⌊n/4⌋) + 2 = … = f(⌊n/2ᵏ⌋) + k.

Chega em f(1) quando ⌊n/2ᵏ⌋ = 1, isto é, k = ⌊lg n⌋ (página de funções iteradas). Logo f(n) = ⌊lg n⌋.

É a recorrência da **busca binária**: cada passo corta o intervalo pela metade.

## Passo 4: quando há multiplicação

f(0) = 0 e f(n) = 2f(n − 1) + 1 (Torres de Hanói).

f(n) = 2f(n−1) + 1
= 2(2f(n−2) + 1) + 1 = 4f(n−2) + 2 + 1
= 8f(n−3) + 4 + 2 + 1
= 2ᵏf(n−k) + (2ᵏ⁻¹ + … + 2 + 1)
= 2ᵏf(n−k) + 2ᵏ − 1.

Com k = n: f(n) = 2ⁿ·0 + 2ⁿ − 1 = 2ⁿ − 1.

O Teorema 29 das notas generaliza esse roteiro para recorrências da forma f(n) = m(n)·f(h(n)) + s(n): a fórmula fechada sai com um somatório de produtos.

::: pergunta
Resolva por iteração: f(0) = 3 e f(n) = f(n − 1) + 2n − 1 para n ≥ 1. Confira com n = 2.
::: resposta
f(n) = f(0) + ∑ᵢ₌₁ⁿ (2i − 1) = 3 + n² (a soma dos n primeiros ímpares é n²).

Conferindo: f(1) = 3 + 1 = 4, f(2) = 4 + 3 = 7. E 3 + 2² = 7. Confere.
:::

::: pergunta
Resolva para n potência de 2: f(1) = 1 e f(n) = 2f(n/2) + n.
::: resposta
f(n) = 2f(n/2) + n = 4f(n/4) + 2n = 8f(n/8) + 3n = 2ᵏf(n/2ᵏ) + kn.

Com n/2ᵏ = 1, k = lg n: f(n) = n·f(1) + n lg n = n lg n + n.

Conferindo: f(2) = 2·1 + 2 = 4 e 2·1 + 2 = 4. f(4) = 2·4 + 4 = 12 e 4·2 + 4 = 12. É a recorrência do *merge sort*.
:::

::: cuidado
Parar de abrir cedo demais e "adivinhar" o padrão com só um passo. Abra pelo menos três vezes. E sempre confira a fórmula final com n = 0, 1, 2: a maioria dos erros é de ±1 no limite do somatório.
:::

::: caderno
Escreva os 5 passos do roteiro com suas palavras e resolva, ao lado, f(0) = 1, f(n) = 3f(n − 1). (Resposta esperada: 3ⁿ. Confira você mesmo.)
:::

::: resumo
- Recorrência = descrição recursiva; objetivo = fórmula fechada.
- Iteração: abrir k vezes, achar o padrão, escolher k para chegar à condição inicial, resolver o somatório, conferir.
- f(n) = f(n−1) + n ⇒ n(n+1)/2. f(n) = f(⌊n/2⌋) + 1 ⇒ ⌊lg n⌋. f(n) = 2f(n−1) + 1 ⇒ 2ⁿ − 1.
:::
