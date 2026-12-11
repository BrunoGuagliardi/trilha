---
titulo: Sequências, funções e permutações
parte: Parte III. Contagem
material: Notas do Renato Carmo, unidades 29 a 32 (p. 143 a 170), Teoremas 59 a 74. Exercícios: apêndices A.9 e A.10
---

::: tente
Quantas senhas de 4 dígitos existem? E quantas de 4 dígitos **sem repetir** nenhum? Qual é a diferença no raciocínio?
:::

## Passo 1: sequências com repetição

Uma sequência de tamanho k com elementos de um conjunto de n elementos: cada uma das k posições tem n opções, independentes. Pelo produto:

**nᵏ** sequências.

Senhas de 4 dígitos: 10⁴ = 10.000. Palavras de 8 bits: 2⁸ = 256.

## Passo 2: é o mesmo que contar funções

Uma sequência de tamanho k com elementos de B **é** uma função de [k] em B: a posição i vai para o elemento na posição i. Então o número de funções de A em B é |B|^|A|.

E os subconjuntos de A? Cada subconjunto é uma função de A em {0, 1} ("está" ou "não está"). Logo A tem 2^|A| subconjuntos (Teorema 62).

::: pergunta
Quantas funções existem de um conjunto de 3 elementos em um de 5? E de um de 5 em um de 3?
::: resposta
5³ = 125 e 3⁵ = 243. A base é o **contradomínio** (para onde vai), e o expoente é o **domínio** (de onde vem).
:::

## Passo 3: sem repetição (funções injetoras, arranjos)

Sequências de tamanho k **sem repetir** elementos, de um conjunto de n:

n·(n − 1)·(n − 2)·…·(n − k + 1) = n!/(n − k)!

A primeira posição tem n opções, a segunda n − 1 (não pode repetir a primeira), e assim por diante. Isso também conta as funções **injetoras** de [k] em [n] (Teorema 67).

::: pergunta
Então, quantas senhas de 4 dígitos sem repetição?
::: resposta
10·9·8·7 = 5040.
:::

## Passo 4: permutações

Uma **permutação** de n elementos é uma sequência de tamanho n sem repetição, ou seja, uma ordem para todos eles: n! permutações.

| n | n! |
| --- | --- |
| 3 | 6 |
| 5 | 120 |
| 10 | 3.628.800 |
| 20 | ≈ 2,4·10¹⁸ |

## Passo 5: permutações circulares

De quantas formas n pessoas sentam numa mesa redonda, se só importa quem está à esquerda e à direita de cada um (girar a mesa não muda nada)?

Cada arranjo circular corresponde a **n** permutações em fila (uma para cada ponto de "corte" da roda). Logo:

n!/n = **(n − 1)!** (Teorema 74).

::: pergunta
5 amigos numa mesa redonda: quantos arranjos? E se, além de girar, virar a mesa (espelhar) também não mudar nada?
::: resposta
4! = 24. Se espelhar também conta como igual, cada arranjo foi contado 2 vezes (ele e o espelho), então 24/2 = 12 (para n ≥ 3).
:::

::: pergunta
Quantas "palavras" (sequências de letras, com ou sem sentido) de 3 letras distintas dá para formar com as letras de COMPUTA?
::: resposta
COMPUTA tem 7 letras distintas. 7·6·5 = 210.
:::

::: cuidado
Confundir nᵏ (com repetição) com n!/(n − k)! (sem repetição). Pergunte sempre: depois de usar um elemento, ele pode aparecer de novo?
:::

::: caderno
Faça uma tabela "pode repetir? / a ordem importa?" com 4 casas. Preencha as duas da linha "a ordem importa" com as fórmulas desta página e um exemplo seu. Deixe a linha "a ordem não importa" para a próxima página.
:::

::: resumo
- Sequências de tamanho k de n elementos: nᵏ (= funções [k] → [n]).
- Sem repetição: n!/(n − k)! (= funções injetoras).
- Permutações: n!. Circulares: (n − 1)!.
- Subconjuntos de A: 2^|A|.
:::
