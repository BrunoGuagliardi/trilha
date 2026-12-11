---
titulo: Indução
parte: Parte I. Indução
material: Notas do Renato Carmo, unidades 7 a 12 (p. 20 a 40). Exercícios: apêndice A.5
---

::: tente
Uma fila infinita de dominós. Você sabe duas coisas: (1) o primeiro cai; (2) sempre que um cai, ele derruba o seguinte. Todos caem? Por que precisa das duas informações?
:::

## Passo 1: a ideia do dominó

Para provar que uma afirmação P(n) vale para todo n ≥ n₀:

1. **Base**: provar P(n₀). (O primeiro dominó cai.)
2. **Passo**: provar que, **se** P(k) vale, **então** P(k + 1) vale, para todo k ≥ n₀. (Cada dominó derruba o próximo.)

A hipótese "P(k) vale" no passo se chama **hipótese de indução** (HI). Você não está supondo o que quer provar: está provando uma implicação.

::: pergunta
No dominó, o que dá errado se faltar a base? E se faltar o passo?
::: resposta
Sem base: talvez nenhum dominó caia. A regra "se um cai, o próximo cai" é verdadeira mesmo se ninguém empurrar o primeiro. Sem passo: só o primeiro cai, e nada garante o resto.
:::

## Passo 2: um exemplo completo

**Afirmação**: para todo n ≥ 1, ∑ᵢ₌₁ⁿ i = n(n+1)/2.

**Base** (n = 1): o lado esquerdo é 1; o direito é 1·2/2 = 1. Iguais.

**Passo**: suponha que ∑ᵢ₌₁ᵏ i = k(k+1)/2 para algum k ≥ 1 (HI). Vamos provar para k + 1:

∑ᵢ₌₁ᵏ⁺¹ i = (∑ᵢ₌₁ᵏ i) + (k + 1)  ← separei o último termo

= k(k+1)/2 + (k + 1)  ← usei a HI

= (k + 1)(k/2 + 1) = (k + 1)(k + 2)/2.

Que é a fórmula com n = k + 1. ∎

O movimento-chave, quase sempre: **separar o caso k + 1 de um jeito que o caso k apareça dentro**, e aí usar a HI.

::: pergunta
Prove por indução que 2ⁿ > n para todo n ≥ 0. Escreva a base e o passo no papel antes de abrir.
::: resposta
Base (n = 0): 2⁰ = 1 > 0.

Passo: suponha 2ᵏ > k (HI), com k ≥ 0. Então 2ᵏ⁺¹ = 2·2ᵏ > 2k (pela HI). Falta ver que 2k ≥ k + 1, o que vale para k ≥ 1. Para k = 0, confira direto: 2¹ = 2 > 1. Logo 2ᵏ⁺¹ > k + 1 em todos os casos. ∎

Repare no detalhe do k = 0: às vezes o passo só funciona a partir de certo k, e os primeiros casos precisam ser conferidos à mão.
:::

## Passo 3: indução forte

Às vezes, para provar P(k + 1), você precisa não só de P(k), mas de algum caso **anterior**, como P(⌊(k+1)/2⌋). A indução forte permite supor **todos** os casos de n₀ até k.

Exemplo: todo inteiro n ≥ 1 pode ser escrito como soma de potências de 2 distintas (é o que garante que todo número tem representação binária).

- Base: 1 = 2⁰.
- Passo: suponha que vale para todos os números de 1 até k. Para k + 1:
  - Se k + 1 é par, k + 1 = 2·m com m = (k+1)/2 ≤ k. Pela HI, m é soma de potências de 2 distintas; multiplicando cada uma por 2, continuam distintas, e somam k + 1.
  - Se k + 1 é ímpar, k é par e já foi coberto pela HI (se k ≥ 1). A representação de k não usa 2⁰ (porque k é par); somando 2⁰ = 1, fica k + 1, com potências distintas.

Aqui a HI do caso par usa m = (k+1)/2, que não é k. Por isso a indução forte.

::: pergunta
No caso ímpar, por que foi importante que a representação de k **não** use 2⁰?
::: resposta
Porque vamos somar 2⁰ a ela. Se 2⁰ já estivesse lá, teríamos 2⁰ duas vezes, e as potências não seriam distintas. Como k é par, a soma das outras potências (todas pares) já dá k, e 2⁰ não aparece.
:::

## Passo 4: o erro dos cavalos

"Prova" de que todos os cavalos têm a mesma cor: base com 1 cavalo (óbvio). Passo: num grupo de k + 1 cavalos, tire o primeiro: sobram k, todos da mesma cor pela HI. Tire o último: os outros k também têm a mesma cor. Os dois grupos se sobrepõem, então todos têm a mesma cor.

::: pergunta
Onde está o erro?
::: resposta
O passo de k = 1 para k + 1 = 2 falha. Com 2 cavalos, tirar o primeiro deixa {cavalo 2}; tirar o último deixa {cavalo 1}. Os grupos **não se sobrepõem**, e o argumento da sobreposição não vale. O passo precisa funcionar para **todo** k ≥ n₀, inclusive o primeiro.
:::

::: cuidado
Escrever "suponha que vale para todo n" no lugar da HI. A hipótese é para **um** k fixo (ou, na forte, para todos até k). Supor para todo n é supor o que você quer provar.
:::

::: caderno
Escreva o "esqueleto" de uma prova por indução, com as palavras que você usaria (Base, HI, Passo), e ao lado de cada parte a frase do dominó que ela representa.
:::

::: resumo
- Base + passo (P(k) ⇒ P(k+1)) provam P(n) para todo n ≥ n₀.
- No passo, separe o caso k + 1 para fazer aparecer o caso k, e use a HI.
- Indução forte: pode usar todos os casos anteriores.
- O passo precisa valer para todo k ≥ n₀, inclusive o primeiro.
:::
