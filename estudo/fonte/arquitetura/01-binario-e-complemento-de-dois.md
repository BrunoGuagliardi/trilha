---
titulo: Binário, hexadecimal e complemento de dois
parte: Representação e aritmética
material: Ficha CI1212, itens "introdução e representação binária" e "aritmética de inteiros". Patterson e Hennessy, Organização e Projeto de Computadores, seção 2.4
---

::: tente
Em C, num `int` de 32 bits, `2147483647 + 1` dá `-2147483648`. Por que o número "dá a volta" e fica negativo, em vez de dar erro?
:::

## Passo 1: posições valem potências

Em decimal, 352 = 3·100 + 5·10 + 2·1. Em binário, é igual, com potências de 2:

| peso | 8 | 4 | 2 | 1 |
| --- | --- | --- | --- | --- |
| bit | 1 | 1 | 0 | 1 |

1101₂ = 8 + 4 + 1 = 13.

**Decimal para binário**: divida por 2 repetidamente e leia os restos de baixo para cima. 13 → 6 resto 1 → 3 resto 0 → 1 resto 1 → 0 resto 1. Lendo de baixo: 1101.

## Passo 2: hexadecimal é binário resumido

Cada dígito hexa (0–9, A–F) vale exatamente **4 bits**:

| hexa | 0 | 1 | … | 9 | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| binário | 0000 | 0001 | … | 1001 | 1010 | 1011 | 1100 | 1101 | 1110 | 1111 |

0x3F = 0011 1111 = 63. Por isso endereços e instruções aparecem em hexa: 32 bits viram 8 dígitos.

::: pergunta
Converta 0xA5 para binário e decimal.
::: resposta
A = 1010, 5 = 0101: 10100101. Em decimal: 10·16 + 5 = 165.
:::

## Passo 3: negativos em complemento de dois

Com n bits, o bit mais à esquerda passa a valer **−2ⁿ⁻¹** em vez de +2ⁿ⁻¹. Com 4 bits:

| peso | −8 | 4 | 2 | 1 |
| --- | --- | --- | --- | --- |
| 1101 | 1 | 1 | 0 | 1 |

1101 = −8 + 4 + 1 = **−3**.

Com n bits, os valores vão de −2ⁿ⁻¹ a 2ⁿ⁻¹ − 1. Com 4 bits: −8 a 7. Com 32 bits: −2.147.483.648 a 2.147.483.647.

**Para negar um número**: inverta todos os bits e some 1.

5 = 0101 → inverte: 1010 → soma 1: 1011 = −8 + 2 + 1 = −5. Confere.

::: pergunta
Em 8 bits, quanto vale 11111111? E como se escreve −20?
::: resposta
11111111 = −128 + 127 = **−1**.

−20: 20 = 00010100 → inverte: 11101011 → soma 1: **11101100**. Conferindo: −128 + 64 + 32 + 8 + 4 = −20.
:::

## Passo 4: por que complemento de dois

A grande vantagem: **a soma é a mesma** para positivos e negativos. O hardware não precisa saber o sinal.

```
  0101   (5)
+ 1101   (−3)
------
1 0010   → descarta o "vai um" que sai dos 4 bits → 0010 = 2
```

Certo: 5 + (−3) = 2.

## Passo 5: overflow

Somar dois números que cabem pode dar um que **não** cabe. Com 4 bits: 0111 (7) + 0001 (1) = 1000, que é −8.

Regra: há overflow quando se somam dois números **de mesmo sinal** e o resultado tem **sinal diferente**. Somar números de sinais opostos nunca dá overflow.

::: pergunta
E o `2147483647 + 1` do "Antes de ler, tente"?
::: resposta
2147483647 é 0111…1 (um 0 e 31 uns). Somando 1, vira 1000…0, que em complemento de dois é −2³¹ = −2147483648. É o mesmo overflow de 7 + 1 = −8 em 4 bits. Em C, overflow de `int` com sinal é comportamento indefinido; na prática, quase sempre "dá a volta" assim.
:::

::: cuidado
O "vai um" que sai do bit mais à esquerda (*carry out*) **não** é o mesmo que overflow. Em 5 + (−3) houve *carry out* e o resultado está certo. Em 7 + 1 não houve *carry out* e houve overflow.
:::

::: caderno
Desenhe um "relógio" com os 16 valores de 4 bits em círculo (0000 em cima), escrevendo ao lado o valor em complemento de dois. Marque onde fica o salto de 7 para −8.
:::

::: resumo
- Binário: posições valem 2ᵏ. Hexa: 4 bits por dígito.
- Complemento de dois: o bit da esquerda vale −2ⁿ⁻¹. Faixa: −2ⁿ⁻¹ a 2ⁿ⁻¹ − 1.
- Negar: inverte e soma 1.
- Overflow: mesmos sinais na entrada, sinal diferente na saída.
:::
