---
titulo: Subconjuntos de tamanho fixo e coeficientes binomiais
parte: Parte III. Contagem
material: Notas do Renato Carmo, unidade 33 (p. 171 a 181), Teoremas 75 a 81. Exercícios: apêndice A.11
---

::: tente
De 5 amigos, você vai escolher 2 para ir ao cinema. Quantas duplas diferentes? Liste todas, com as iniciais A, B, C, D, E.
:::

## Passo 1: quando a ordem não importa

Se a ordem importasse, seriam 5·4 = 20 escolhas. Mas a dupla {A, B} é a mesma que {B, A}: cada dupla foi contada 2 vezes (2! ordens). Logo 20/2 = 10.

Em geral, o número de subconjuntos de k elementos de um conjunto de n é

**C(n, k) = n!/(k!(n − k)!)**,

lido "n escolhe k". Também se escreve como n em cima de k, entre parênteses.

O raciocínio: conte as sequências sem repetição (n!/(n − k)!) e divida pelas k! ordens de cada subconjunto.

::: pergunta
Quanto vale C(5, 2)? Confira com a sua lista do "tente".
::: resposta
5!/(2!·3!) = 120/(2·6) = 10. As duplas: AB, AC, AD, AE, BC, BD, BE, CD, CE, DE.
:::

## Passo 2: propriedades que você usa toda hora

| Propriedade | Por quê, em palavras |
| --- | --- |
| C(n, 0) = C(n, n) = 1 | só um jeito de escolher nada ou tudo |
| C(n, k) = C(n, n − k) | escolher quem vai = escolher quem fica |
| C(n, k) = C(n−1, k) + C(n−1, k−1) | o elemento n está fora ou dentro do subconjunto (relação de Pascal) |
| ∑ₖ C(n, k) = 2ⁿ | somando todos os tamanhos, dá todos os subconjuntos |

::: pergunta
Explique a relação de Pascal com o exemplo dos 5 amigos e o amigo E.
::: resposta
As duplas que **não** têm E são as duplas de {A, B, C, D}: C(4, 2) = 6. As que **têm** E precisam de mais 1 pessoa entre {A, B, C, D}: C(4, 1) = 4. Total: 6 + 4 = 10 = C(5, 2).
:::

## Passo 3: o binômio de Newton

(x + y)ⁿ = ∑ₖ₌₀ⁿ C(n, k)·xᵏ·yⁿ⁻ᵏ.

Por quê? Abrir (x + y)(x + y)…(x + y) é escolher, em cada um dos n parênteses, x ou y. O termo xᵏyⁿ⁻ᵏ aparece uma vez para cada escolha de **quais** k parênteses dão x: C(n, k) vezes.

Com x = y = 1: 2ⁿ = ∑ C(n, k). É a última linha da tabela acima.

::: pergunta
Qual é o coeficiente de x³ em (x + 1)⁵?
::: resposta
C(5, 3) = 10.
:::

## Passo 4: anagramas com letras repetidas (multinomiais)

Quantos anagramas tem BANANA? São 6 letras: B uma vez, A três vezes, N duas vezes.

Se as letras fossem todas diferentes, seriam 6! = 720. Mas trocar os três A entre si não muda a palavra (3! trocas), nem os dois N (2! trocas). Logo

6!/(1!·3!·2!) = 720/12 = **60**.

Isso é o **coeficiente multinomial** (Teorema 81): n!/(n₁!·n₂!·…·nₖ!), com n₁ + … + nₖ = n.

::: pergunta
Quantos anagramas tem ARARA?
::: resposta
5 letras: A três vezes, R duas. 5!/(3!·2!) = 120/12 = 10. (Repare que é igual a C(5, 2): escolher as 2 posições dos R.)
:::

::: pergunta
Num campeonato, 10 times são divididos em um grupo de 3, um de 3 e um de 4, com os grupos **nomeados** (Grupo 1, 2, 3). Quantas divisões?
::: resposta
10!/(3!·3!·4!) = 3.628.800/(6·6·24) = 4200.
:::

::: cuidado
Se os grupos **não** tivessem nome (só importa quem fica junto), os dois grupos de 3 poderiam ser trocados sem mudar nada, e a resposta seria 4200/2 = 2100. Sempre pergunte: os grupos (ou as urnas) são distinguíveis?
:::

::: caderno
Complete a tabela da página anterior: a linha "a ordem não importa, sem repetição" é C(n, k). Desenhe o triângulo de Pascal até a linha 5 e circule C(5, 2).
:::

::: resumo
- C(n, k) = n!/(k!(n − k)!): subconjuntos de tamanho k.
- C(n, k) = C(n, n−k); Pascal: C(n, k) = C(n−1, k) + C(n−1, k−1).
- (x + y)ⁿ = ∑ C(n, k)xᵏyⁿ⁻ᵏ.
- Anagramas com repetição: n!/(n₁!·…·nₖ!).
:::
