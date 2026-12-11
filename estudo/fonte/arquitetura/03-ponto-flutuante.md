---
titulo: Ponto flutuante (IEEE 754)
parte: Representação e aritmética
material: Ficha CI1212, item "aritmética de ponto flutuante". Patterson e Hennessy, Organização e Projeto de Computadores, seção 3.5
---

::: tente
Em C, `0.1 + 0.2 == 0.3` dá **falso**. Antes de ler: por quê?
:::

## Passo 1: notação científica em binário

Em decimal, 6.500.000 = 6,5 × 10⁶. Em binário, faz-se o mesmo com potências de 2:

13,25 = 1101,01₂ = 1,10101₂ × 2³.

Repare: em binário, o dígito antes da vírgula (normalizado) é **sempre 1**. Então não precisa ser guardado.

## Passo 2: os 32 bits de um `float`

| Sinal | Expoente | Fração |
| --- | --- | --- |
| 1 bit | 8 bits | 23 bits |

valor = (−1)^sinal × 1,fração × 2^(expoente − 127)

- **Sinal**: 0 positivo, 1 negativo.
- **Expoente** com **viés** de 127: guarda-se expoente + 127, para não precisar de negativos.
- **Fração**: os bits depois da vírgula (o "1," fica implícito).

O `double` tem 1 + 11 + 52 bits, viés 1023.

## Passo 3: um exemplo completo

13,25 = 1,10101 × 2³.

- Sinal: 0.
- Expoente: 3 + 127 = 130 = 10000010.
- Fração: 10101 seguido de zeros até 23 bits.

0 10000010 10101000000000000000000 = 0x41540000.

::: pergunta
Como fica −0,75 em `float`? (Dica: 0,75 = 0,11₂.)
::: resposta
0,75 = 0,11₂ = 1,1₂ × 2⁻¹.

- Sinal: 1.
- Expoente: −1 + 127 = 126 = 01111110.
- Fração: 1 seguido de zeros.

1 01111110 10000000000000000000000 = 0xBF400000.
:::

## Passo 4: por que 0,1 + 0,2 ≠ 0,3

0,1 em binário é **periódico**: 0,000110011001100…₂ (o "0011" se repete para sempre), como 1/3 = 0,333… em decimal. Com 23 (ou 52) bits, ele é **cortado**. 0,1, 0,2 e 0,3 são todos guardados com um pequeno erro, e os erros não se cancelam.

::: pergunta
Então como comparar dois números de ponto flutuante em C?
::: resposta
Com uma tolerância: `fabs(a - b) < 1e-9` (ou uma tolerância relativa ao tamanho dos números), e não com `==`.
:::

## Passo 5: os casos especiais

| Expoente | Fração | Significa |
| --- | --- | --- |
| tudo 0 | 0 | ±0 |
| tudo 0 | ≠ 0 | número desnormalizado (muito perto de 0) |
| tudo 1 | 0 | ±infinito (ex.: 1.0/0.0) |
| tudo 1 | ≠ 0 | NaN, "não é um número" (ex.: 0.0/0.0) |

## Passo 6: somar em ponto flutuante

Para somar, o hardware: (1) alinha os expoentes, deslocando a fração do menor; (2) soma as frações; (3) normaliza de novo; (4) arredonda.

No passo 1, bits do número menor podem "cair para fora". Consequência: somar um número muito pequeno a um muito grande pode não mudar nada.

::: pergunta
Num `float` (fração de 23 bits), quanto dá 16.777.216 + 1? (16.777.216 = 2²⁴.)
::: resposta
16.777.216. Com 2²⁴, o espaço entre `float` vizinhos já é 2: o 1 cai fora no alinhamento e o resultado arredonda de volta. É também por isso que a ordem de uma soma longa de `float` muda o resultado: somar primeiro os pequenos perde menos.
:::

::: cuidado
Usar `float` para dinheiro. R$ 0,10 não é representável exatamente. Sistemas financeiros guardam centavos em inteiros.
:::

::: caderno
Escreva os 32 bits de 13,25 em três caixas (sinal, expoente, fração), e embaixo de cada uma, com suas palavras, para que ela serve.
:::

::: resumo
- valor = (−1)ˢ × 1,fração × 2^(expoente − viés). `float`: 1 + 8 + 23, viés 127.
- O "1," é implícito.
- Muitos decimais (0,1) são periódicos em binário: há erro de arredondamento.
- Compare com tolerância, nunca com `==`.
- Expoente todo 1: infinito ou NaN.
:::
