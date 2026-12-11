---
titulo: Recorrências lineares homogêneas
parte: Parte II. Recorrências
material: Notas do Renato Carmo, unidades 20 e 21 (p. 77 a 88), Teoremas 30 a 34. Exercícios: apêndice A.6.2
---

::: tente
F(0) = 0, F(1) = 1, F(n) = F(n−1) + F(n−2). Calcule F(10), e depois as razões F(n)/F(n−1) para n = 5, 6, 7, 8. Para que número elas parecem ir?
:::

## Passo 1: por que a iteração não basta

Abrir F(n) = F(n−1) + F(n−2) gera uma árvore: cada termo chama **dois** anteriores, e o padrão não fica limpo. Precisamos de outra ideia.

## Passo 2: o chute exponencial

As razões do "tente" se aproximam de um número (≈ 1,618). Isso sugere que F(n) cresce **mais ou menos como rⁿ**. Vamos ver para que r a função g(n) = rⁿ satisfaz a recorrência:

rⁿ = rⁿ⁻¹ + rⁿ⁻²

Dividindo por rⁿ⁻²:

r² = r + 1, ou seja, **r² − r − 1 = 0**.

Esse é o **polinômio característico**: X² − X − 1. As raízes são

r₁ = (1 + √5)/2 ≈ 1,618 e r₂ = (1 − √5)/2 ≈ −0,618.

## Passo 3: combinar as soluções

Se r₁ⁿ e r₂ⁿ satisfazem a recorrência, **qualquer combinação** c₁r₁ⁿ + c₂r₂ⁿ também satisfaz (as notas mostram que as soluções formam um espaço vetorial: Teoremas 30 e 31). As constantes c₁ e c₂ saem das condições iniciais:

- n = 0: c₁ + c₂ = 0
- n = 1: c₁r₁ + c₂r₂ = 1

Da primeira, c₂ = −c₁. Na segunda: c₁(r₁ − r₂) = 1, e r₁ − r₂ = √5. Logo c₁ = 1/√5 e c₂ = −1/√5:

F(n) = (r₁ⁿ − r₂ⁿ)/√5.

É a fórmula de Binet. Como |r₂| < 1, r₂ⁿ some rápido, e F(n) ≈ r₁ⁿ/√5.

::: pergunta
Quanto é F(10)? Confira com a aproximação r₁¹⁰/√5.
::: resposta
F(10) = 55 (0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55). E 1,618¹⁰ ≈ 122,99; dividido por √5 ≈ 2,236 dá ≈ 55,0.
:::

## Passo 4: a receita geral

Para f(n) = a₁f(n−1) + a₂f(n−2) + … + aₖf(n−k):

1. Escreva o polinômio característico: Xᵏ − a₁Xᵏ⁻¹ − … − aₖ.
2. Ache as raízes.
3. Se as raízes r₁, …, rₖ são **distintas**: f(n) = c₁r₁ⁿ + … + cₖrₖⁿ.
4. Ache os c's com as k condições iniciais (um sistema linear).
5. Confira com um valor que você não usou.

::: pergunta
Resolva f(0) = 2, f(1) = 5, f(n) = 5f(n−1) − 6f(n−2).
::: resposta
Polinômio: X² − 5X + 6 = (X − 2)(X − 3). Raízes 2 e 3. Então f(n) = c₁2ⁿ + c₂3ⁿ.

- n = 0: c₁ + c₂ = 2
- n = 1: 2c₁ + 3c₂ = 5

Subtraindo 2 vezes a primeira da segunda: c₂ = 1, e c₁ = 1. Logo f(n) = 2ⁿ + 3ⁿ.

Conferindo com n = 2: pela recorrência, 5·5 − 6·2 = 13; pela fórmula, 4 + 9 = 13.
:::

## Passo 5: raízes repetidas (Teoremas 33 e 34)

Se uma raiz r aparece **m vezes**, ela contribui com m termos: rⁿ, n·rⁿ, n²·rⁿ, …, nᵐ⁻¹·rⁿ.

Exemplo: f(n) = 4f(n−1) − 4f(n−2). Polinômio X² − 4X + 4 = (X − 2)². Raiz 2, duas vezes. Então

f(n) = c₁2ⁿ + c₂n2ⁿ.

::: pergunta
Com f(0) = 1 e f(1) = 4 na recorrência acima, quanto valem c₁ e c₂?
::: resposta
n = 0: c₁ = 1. n = 1: 2c₁ + 2c₂ = 4, logo c₂ = 1. Então f(n) = 2ⁿ + n2ⁿ = (n + 1)2ⁿ.

Conferindo: f(2) = 4·4 − 4·1 = 12, e (2+1)·4 = 12.
:::

::: cuidado
Escrever o polinômio com os sinais errados. De f(n) = 5f(n−1) − 6f(n−2), o polinômio é X² − 5X **+** 6: tudo vai para o lado esquerdo, então os sinais trocam.
:::

::: caderno
Escreva a receita dos 5 passos, e ao lado o exemplo de Fibonacci passo a passo, com suas palavras. Marque com cor diferente o passo onde você mais erra.
:::

::: resumo
- Chute f(n) = rⁿ ⇒ polinômio característico.
- Raízes distintas: f(n) = ∑ cᵢrᵢⁿ. Raiz com multiplicidade m: rⁿ, nrⁿ, …, nᵐ⁻¹rⁿ.
- Condições iniciais ⇒ sistema linear ⇒ constantes.
- Fibonacci: F(n) = (r₁ⁿ − r₂ⁿ)/√5 ≈ 1,618ⁿ/√5.
:::
