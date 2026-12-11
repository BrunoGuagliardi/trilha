---
titulo: Conjuntos, inteiros e somatórios
parte: Parte I. Indução
material: Notas do Renato Carmo, unidade 3 (p. 8 a 11). Exercícios: apêndice A.2
---

::: tente
Quanto dá 1 + 2 + 3 + … + 100? Tente achar um atalho sem somar um por um.
:::

## Passo 1: a notação que as notas usam

| Escrito | Lê-se | Exemplo |
| --- | --- | --- |
| ℕ | naturais; nas notas, o 0 é natural (repare em "ℕ − {0}" no Teorema 19) | {0, 1, 2, …} |
| ℤ | inteiros | {…, −1, 0, 1, …} |
| [a..b] | inteiros de a até b | [2..5] = {2, 3, 4, 5} |
| [n] | inteiros de 1 até n | [3] = {1, 2, 3} |
| \|A\| | quantos elementos A tem | \|[2..5]\| = 4 |
| A ⊆ B | todo elemento de A está em B | [2..3] ⊆ [1..5] |
| lg x | logaritmo na base 2 | lg 8 = 3 |

::: pergunta
Quantos elementos tem [a..b], com a ≤ b inteiros? Teste com [2..5] antes de responder.
::: resposta
b − a + 1. Em [2..5]: 5 − 2 + 1 = 4. O "+1" é o erro mais comum (o famoso erro da cerca: 10 metros de cerca com estacas a cada metro precisam de 11 estacas).
:::

## Passo 2: o somatório é um laço `for`

```
 b
 ∑ f(i)    =    f(a) + f(a+1) + … + f(b)
i=a
```

É exatamente:

```c
soma = 0;
for (i = a; i <= b; i++)
    soma += f(i);
```

Se a > b, o laço não roda e a soma é **0** (soma vazia). O produtório ∏ é o mesmo com multiplicação, e o produtório vazio vale **1**.

## Passo 3: as três regras de manipulação

1. **Constante sai**: ∑ c·f(i) = c · ∑ f(i).
2. **Soma se separa**: ∑ (f(i) + g(i)) = ∑ f(i) + ∑ g(i).
3. **Constante somada n vezes**: ∑ᵢ₌₁ⁿ c = n·c.

E a mudança de índice: ∑ᵢ₌₁ⁿ f(i) = ∑ⱼ₌₀ⁿ⁻¹ f(j + 1) (troque i por j + 1 e ajuste os limites).

## Passo 4: as duas somas que você precisa saber de cor

**Progressão aritmética** (o truque de Gauss): escreva a soma de trás para frente embaixo dela mesma.

```
S =   1   +   2   + … +   n
S =   n   + (n−1) + … +   1
2S = (n+1) + (n+1) + … + (n+1)   = n(n+1)
```

Logo ∑ᵢ₌₁ⁿ i = n(n + 1)/2.

::: pergunta
E então, quanto dá 1 + 2 + … + 100?
::: resposta
100 · 101 / 2 = 5050.
:::

**Progressão geométrica**: para r ≠ 1,

∑ᵢ₌₀ⁿ rⁱ = (rⁿ⁺¹ − 1)/(r − 1).

Por quê? Chame a soma de S. Então rS − S tem quase tudo cancelado: sobra rⁿ⁺¹ − 1.

::: pergunta
Quanto vale 1 + 2 + 4 + … + 2¹⁰? E o que isso tem a ver com números binários?
::: resposta
(2¹¹ − 1)/(2 − 1) = 2047. Em binário, 2047 é 11111111111 (onze 1s): somar todas as potências de 2 até 2¹⁰ é ligar os 11 bits. E 2047 + 1 = 2¹¹. Essa conta aparece em árvores binárias e em Arquitetura.
:::

::: pergunta
Calcule ∑ᵢ₌₁ⁿ (2i + 1) usando as regras do Passo 3.
::: resposta
2·∑i + ∑1 = 2 · n(n+1)/2 + n = n² + n + n = n² + 2n. Teste com n = 2: 3 + 5 = 8 e 4 + 4 = 8. Confere.
:::

::: cuidado
Mudar o limite inferior muda a soma. ∑ᵢ₌₀ⁿ i e ∑ᵢ₌₁ⁿ i dão o mesmo (o termo i = 0 vale 0), mas ∑ᵢ₌₀ⁿ 2ⁱ e ∑ᵢ₌₁ⁿ 2ⁱ diferem em 1. Sempre confira o primeiro termo.
:::

::: caderno
Escreva o truque de Gauss e o truque da PG com suas palavras, cada um com um desenho ou exemplo pequeno (n = 4) que convença você.
:::

::: resumo
- \|[a..b]\| = b − a + 1.
- ∑ é um `for`. Soma vazia = 0; produto vazio = 1.
- ∑ᵢ₌₁ⁿ i = n(n+1)/2.
- ∑ᵢ₌₀ⁿ rⁱ = (rⁿ⁺¹ − 1)/(r − 1), para r ≠ 1.
:::
