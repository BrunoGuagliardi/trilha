---
titulo: Somatórios por recorrência e aplicações
parte: Parte II. Recorrências
material: Notas do Renato Carmo, unidades 23 a 25 (p. 101 a 129): somatórios, árvores binárias, árvores AVL, QuickSort. Exercícios: apêndices A.6.4 e A.6.5
---

::: tente
Quanto dá 1² + 2² + … + 10²? Você conhece uma fórmula? Se não, como poderia descobrir uma?
:::

## Passo 1: todo somatório é uma recorrência

S(n) = ∑ᵢ₌₁ⁿ i² satisfaz

S(0) = 0 e S(n) = S(n−1) + n².

Isso é uma recorrência linear não homogênea com g(n) = n² (polinômio de grau 2). Pela tabela da página anterior:

- parte homogênea: X − 1;
- g(n) = n²: G = (X − 1)³;
- total: (X − 1)⁴. Raiz 1 com multiplicidade 4.

Logo S(n) = c₁ + c₂n + c₃n² + c₄n³: um polinômio de **grau 3**. Faz sentido: somar n termos de tamanho até n² dá algo da ordem de n³.

## Passo 2: achar os coeficientes

Precisamos de 4 condições: S(0) = 0, S(1) = 1, S(2) = 5, S(3) = 14.

- c₁ = 0
- c₂ + c₃ + c₄ = 1
- 2c₂ + 4c₃ + 8c₄ = 5
- 3c₂ + 9c₃ + 27c₄ = 14

Resolvendo: c₄ = 1/3, c₃ = 1/2, c₂ = 1/6. Então

S(n) = n/6 + n²/2 + n³/3 = n(n + 1)(2n + 1)/6.

::: pergunta
Então quanto dá 1² + … + 10²? E S(n) é aproximadamente igual a quê?
::: resposta
10·11·21/6 = 385. E S(n) ≈ n³/3 (o termo dominante).
:::

::: pergunta
Sem resolver o sistema: que grau tem o polinômio de ∑ᵢ₌₁ⁿ i³? Quantas condições iniciais seriam necessárias?
::: resposta
Grau 4 (g(n) = n³ tem grau 3, G = (X − 1)⁴, total (X − 1)⁵, cinco coeficientes). Seriam 5 condições: S(0) a S(4). (A resposta, para conferir no fim: [n(n+1)/2]².)
:::

## Passo 3: aplicação, árvores binárias

Uma árvore binária **completa** de altura h (todos os níveis cheios) tem quantos nós?

N(0) = 1 (só a raiz) e N(h) = 2N(h−1) + 1 (a raiz mais duas subárvores de altura h − 1).

É quase Hanói. Resolvendo: N(h) = 2ʰ⁺¹ − 1.

(Aqui, uma árvore com um nó só tem altura 0. As notas usam outra convenção, em que esse nó já tem altura 1, então lá as fórmulas aparecem deslocadas de 1: o Teorema 43 escreve ⌊lg |T|⌋ + 1 ≤ h(T). Confira sempre qual convenção o professor usa.)

Daí sai uma conta que você usa em Algoritmos: uma árvore binária com n nós tem altura pelo menos ⌈lg(n + 1)⌉ − 1. É por isso que buscas em árvores balanceadas levam cerca de lg n passos.

::: pergunta
Quantos nós tem uma árvore binária completa de altura 3? Desenhe para conferir.
::: resposta
2⁴ − 1 = 15 (1 + 2 + 4 + 8).
:::

## Passo 4: aplicação, árvores AVL

Uma AVL é uma árvore em que, em todo nó, as alturas das duas subárvores diferem no máximo em 1. Qual é o **menor** número de nós de uma AVL de altura h?

M(0) = 1, M(1) = 2, M(h) = M(h−1) + M(h−2) + 1.

É Fibonacci disfarçado (somando 1 dos dois lados, M(h) + 1 satisfaz a recorrência de Fibonacci). Logo M(h) cresce como 1,618ʰ, e a altura de uma AVL com n nós é no máximo cerca de 1,44·lg n. As notas fazem essa conta (Teorema 43).

## Passo 5: aplicação, QuickSort aleatorizado

A unidade 25 monta a recorrência do número **médio** de comparações do QuickSort quando o pivô é escolhido ao acaso, e chega a um resultado aproximadamente igual a 2n ln n ≈ 1,39·n lg n. É a conta que justifica por que o QuickSort é rápido "na média", mesmo sendo lento (n²) no pior caso.

::: cuidado
Esquecer que somatório e recorrência são a mesma coisa vista de dois lados. Se um somatório não tem fórmula conhecida, escreva a recorrência S(n) = S(n−1) + termo(n) e use o método.
:::

::: caderno
Escreva a recorrência da árvore binária completa e desenhe as árvores de altura 0, 1 e 2. Ao lado, explique com suas palavras de onde vem o "2N(h−1) + 1".
:::

::: resumo
- Somatório ∑ᵢ₌₁ⁿ g(i) = recorrência S(n) = S(n−1) + g(n).
- g polinômio de grau d ⇒ S polinômio de grau d + 1.
- ∑ i² = n(n+1)(2n+1)/6 ≈ n³/3.
- Árvore binária completa de altura h: 2ʰ⁺¹ − 1 nós.
- AVL: altura O(lg n), via Fibonacci.
:::
