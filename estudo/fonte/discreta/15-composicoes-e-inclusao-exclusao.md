---
titulo: Composições e inclusão/exclusão
parte: Parte III. Contagem
material: Notas do Renato Carmo, unidade 34 (p. 182 a 191), Teoremas 82 a 87. Exercícios: apêndices A.12 e A.13
---

::: tente
Você tem 10 balas iguais para dividir entre 3 crianças, e cada criança tem que ganhar pelo menos uma. De quantas formas? (Dica: escreva as 10 balas em fila, como 1 + 1 + … + 1.)
:::

## Passo 1: composições (todo mundo ganha pelo menos 1)

Uma **k-composição** de n é uma sequência de k inteiros **positivos** que somam n. Dividir 10 balas entre 3 crianças, cada uma com pelo menos uma, é uma 3-composição de 10, como (2, 5, 3).

O truque das notas: escreva

1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 = 10

Há 9 sinais de "+". Pinte 2 deles de vermelho: eles são as "divisórias" entre as crianças. Por exemplo, pintar o 2º e o 7º dá (2, 5, 3). Cada escolha de divisórias dá uma composição diferente, e vice-versa.

Logo o número de k-composições de n é **C(n − 1, k − 1)** (Teorema 82).

::: pergunta
Então, quantas formas no "Antes de ler, tente"?
::: resposta
C(9, 2) = 36.
:::

## Passo 2: composições fracas (pode ganhar zero)

Se uma criança pode ficar sem bala, é uma **k-composição fraca**: inteiros ≥ 0 que somam n.

Truque: dê uma bala "emprestada" a cada criança antes. Agora são n + k balas e cada uma ganha pelo menos 1: C(n + k − 1, k − 1) (Teorema 84). No fim, cada uma devolve a bala emprestada.

::: pergunta
10 balas iguais para 3 crianças, podendo alguém ficar sem nenhuma. Quantas formas?
::: resposta
C(12, 2) = 66.
:::

::: pergunta
Quantas soluções inteiras não negativas tem x + y + z + w = 6?
::: resposta
É uma 4-composição fraca de 6: C(6 + 4 − 1, 3) = C(9, 3) = 84.
:::

## Passo 3: inclusão/exclusão

Para dois conjuntos: |A ∪ B| = |A| + |B| − |A ∩ B|.

Para três: |A ∪ B ∪ C| = |A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|.

O padrão: **soma** os conjuntos sozinhos, **subtrai** as interseções de dois, **soma** as de três, **subtrai** as de quatro…

Por que o "+|A∩B∩C|" no fim? Um elemento que está nos três foi somado 3 vezes e subtraído 3 vezes: sumiu. Precisa ser somado de volta uma vez.

::: pergunta
Quantos números de 1 a 100 são divisíveis por 2, 3 ou 5?
::: resposta
- Sozinhos: ⌊100/2⌋ + ⌊100/3⌋ + ⌊100/5⌋ = 50 + 33 + 20 = 103.
- De dois: ⌊100/6⌋ + ⌊100/10⌋ + ⌊100/15⌋ = 16 + 10 + 6 = 32.
- De três: ⌊100/30⌋ = 3.

Total: 103 − 32 + 3 = 74.
:::

## Passo 4: juntando as duas ideias

Composições **com teto**: 10 balas para 3 crianças, cada uma ganhando **no máximo 4** (pode zero).

1. Sem teto: C(12, 2) = 66.
2. Seja Aᵢ = "a criança i ganhou 5 ou mais". Dê 5 balas a ela de cara e distribua as outras 5 livremente: C(5 + 2, 2) = 21. Há 3 crianças: 3·21 = 63.
3. Duas crianças com 5 ou mais: dá 5 a cada uma, sobram 0: C(0 + 2, 2) = 1. Há C(3, 2) = 3 pares: 3·1 = 3.
4. As três com 5 ou mais: precisaria de 15 balas, impossível: 0.

Ruins (alguém passou do teto): 63 − 3 + 0 = 60. Boas: 66 − 60 = **6**.

::: pergunta
Liste as 6 para conferir.
::: resposta
Com no máximo 4 cada, somando 10: (2,4,4), (4,2,4), (4,4,2), (3,3,4), (3,4,3), (4,3,3). São 6.
:::

::: cuidado
Esquecer qual é o "universo". Na inclusão/exclusão, você conta os **ruins** (a união dos Aᵢ) e subtrai do total. Escreva sempre "total = …; ruins = …; resposta = total − ruins".
:::

::: caderno
Desenhe o diagrama de Venn de três conjuntos e escreva dentro de cada região quantas vezes ela foi contada em cada etapa (somar, subtrair, somar). Veja que no fim toda região fica com 1.
:::

::: resumo
- k-composições de n (partes ≥ 1): C(n − 1, k − 1). "Divisórias entre os +".
- Fracas (partes ≥ 0): C(n + k − 1, k − 1). "Empreste 1 a cada um".
- Inclusão/exclusão: soma sozinhos, tira os pares, soma os trios…
- Com teto: total menos os que passaram do teto, por inclusão/exclusão.
:::
