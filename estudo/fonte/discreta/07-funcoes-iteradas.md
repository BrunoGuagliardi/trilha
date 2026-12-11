---
titulo: Funções iteradas
parte: Parte I. Indução
material: Notas do Renato Carmo, unidades 16 e 17 (p. 49 a 55), Teorema 22. Exercícios: apêndice A.5
---

::: tente
Você tem R$ 100 e, todo mês, o saldo dobra e depois você gasta R$ 30. Quanto terá depois de 3 meses? E depois de n meses (tente achar o padrão)?
:::

## Passo 1: aplicar a mesma função várias vezes

fⁿ(x) quer dizer "aplicar f, n vezes, começando de x". **Não** é potência.

- f⁰(x) = x (aplicar zero vezes não muda nada)
- f¹(x) = f(x)
- f²(x) = f(f(x))
- fⁿ(x) = f(fⁿ⁻¹(x))

Com f(x) = x + 3: f¹(0) = 3, f²(0) = 6, f³(0) = 9, e fⁿ(x) = x + 3n.

Com f(x) = 2x: fⁿ(x) = 2ⁿx.

## Passo 2: o caso geral f(x) = s + mx (Teorema 22)

O exemplo do dinheiro é f(x) = 2x − 30 (s = −30, m = 2). Vamos abrir:

- f¹(x) = 2x − 30
- f²(x) = 2(2x − 30) − 30 = 4x − 30·(2 + 1)
- f³(x) = 2(4x − 90) − 30 = 8x − 30·(4 + 2 + 1)

O padrão: fⁿ(x) = mⁿx + s·(1 + m + m² + … + mⁿ⁻¹). A soma é uma PG, que dá (mⁿ − 1)/(m − 1) quando m ≠ 1. Então

fⁿ(x) = mⁿx + s·(mⁿ − 1)/(m − 1), se m ≠ 1, e fⁿ(x) = x + sn, se m = 1.

::: pergunta
Quanto você tem depois de 3 meses, começando com R$ 100? E depois de n meses?
::: resposta
f³(100) = 8·100 − 30·7 = 800 − 210 = 590.

Em geral: fⁿ(100) = 2ⁿ·100 − 30·(2ⁿ − 1) = 70·2ⁿ + 30. Confira com n = 3: 70·8 + 30 = 590.
:::

::: pergunta
Com f(x) = 2x − 30, existe um saldo inicial que nunca muda?
::: resposta
Sim: o x com f(x) = x, ou seja, 2x − 30 = x, x = 30. Com R$ 30, você dobra para 60, gasta 30, volta a 30. Esse x se chama **ponto fixo**. Começando acima de 30, o saldo explode; abaixo, afunda.
:::

## Passo 3: iterar o piso (h(n) = ⌊n/2⌋)

Com h(n) = ⌊n/2⌋, pelo Teorema 15 (piso dentro de piso):

h²(n) = ⌊⌊n/2⌋/2⌋ = ⌊n/4⌋, e em geral hᵏ(n) = ⌊n/2ᵏ⌋.

Pergunta típica: qual é o menor k com hᵏ(n) = 1? Precisamos de ⌊n/2ᵏ⌋ = 1, ou seja, 1 ≤ n/2ᵏ < 2, ou seja, 2ᵏ ≤ n < 2ᵏ⁺¹. Isso é k = ⌊lg n⌋.

::: pergunta
Quantas vezes um algoritmo que "corta a entrada pela metade" a cada passo roda, com n = 1000, até a entrada ter tamanho 1?
::: resposta
⌊lg 1000⌋ = 9 (porque 512 ≤ 1000 < 1024). Confira: 1000, 500, 250, 125, 62, 31, 15, 7, 3, 1: nove cortes.
:::

## Passo 4: por que isto vem antes de recorrências

Uma recorrência como T(n) = 2T(n − 1) + 1 diz "para saber T(n), aplique 'dobra e soma 1' ao valor anterior". Abrir a recorrência é exatamente iterar uma função: T(n) = fⁿ(T(0)) com f(x) = 2x + 1. O Teorema 22 resolve na hora:

T(n) = 2ⁿT(0) + (2ⁿ − 1).

Essa é a recorrência das Torres de Hanói (com T(0) = 0, dá 2ⁿ − 1).

::: cuidado
fⁿ(x) é iteração, mas sen²(x) em trigonometria quer dizer (sen x)². As notas usam fⁿ para iteração; na dúvida, leia o contexto.
:::

::: caderno
Escreva a fórmula do Teorema 22 e, embaixo, a história do dinheiro com seus próprios números (quanto você "ganha" multiplicando e quanto gasta). Calcule o ponto fixo.
:::

::: resumo
- fⁿ é aplicar f n vezes; f⁰(x) = x.
- f(x) = s + mx ⇒ fⁿ(x) = mⁿx + s(mⁿ − 1)/(m − 1) (m ≠ 1), ou x + sn (m = 1).
- ⌊n/2⌋ iterado k vezes dá ⌊n/2ᵏ⌋; chega a 1 em ⌊lg n⌋ passos.
- Abrir recorrência = iterar função.
:::
