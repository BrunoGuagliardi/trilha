---
titulo: Piso e teto
parte: Parte I. Indução
material: Notas do Renato Carmo, unidades 5 e 6 (p. 13 a 19), Teoremas 8 a 15. Exercícios: apêndice A.4
---

::: tente
Uma turma de 37 alunos vai ser dividida em grupos de 5. Quantos grupos completos dá para formar? Quantos grupos são necessários para ninguém ficar de fora? Que operação você fez em cada caso?
:::

## Passo 1: arredondar para baixo e para cima

- **Piso** ⌊x⌋: o maior inteiro que é ≤ x. "Arredonda para baixo."
- **Teto** ⌈x⌉: o menor inteiro que é ≥ x. "Arredonda para cima."

| x | ⌊x⌋ | ⌈x⌉ |
| --- | --- | --- |
| 3,7 | 3 | 4 |
| 5 | 5 | 5 |
| −2,3 | **−3** | **−2** |

::: pergunta
E a turma do "Antes de ler, tente"?
::: resposta
Grupos completos: ⌊37/5⌋ = ⌊7,4⌋ = 7. Grupos para caber todo mundo: ⌈37/5⌉ = 8.
:::

::: cuidado
Com negativos, "arredondar para baixo" é ir para **mais negativo**: ⌊−2,3⌋ = −3, não −2. Em C, a divisão inteira de negativos **trunca** (vai em direção a zero): `-7 / 2` dá `-3`, mas ⌊−7/2⌋ = −4.
:::

## Passo 2: a desigualdade que resolve quase tudo (Teoremas 8 e 9)

⌊x⌋ é o **único** inteiro que satisfaz

x − 1 < ⌊x⌋ ≤ x

e ⌈x⌉ é o único inteiro com

x ≤ ⌈x⌉ < x + 1.

Por que isso é útil: para **provar** que ⌊algo⌋ = k, basta mostrar que k é inteiro e que algo − 1 < k ≤ algo.

## Passo 3: as regras de manipulação

| Regra | Condição | Nas notas |
| --- | --- | --- |
| ⌊x + z⌋ = ⌊x⌋ + z | z inteiro | Corolário 10 |
| ⌊−x⌋ = −⌈x⌉ | qualquer x real | Teorema 11 |
| ⌊n/2⌋ + ⌈n/2⌉ = n | n inteiro | exercício |
| ⌈x⌉ = ⌊x⌋ + 1 | x **não** inteiro | segue dos Teoremas 8 e 9 |

::: cuidado
⌊x + y⌋ **não** é sempre ⌊x⌋ + ⌊y⌋. Exemplo: x = y = 0,5. ⌊1⌋ = 1, mas ⌊0,5⌋ + ⌊0,5⌋ = 0. A regra só vale quando um dos dois é inteiro.
:::

::: pergunta
Verifique ⌊n/2⌋ + ⌈n/2⌉ = n para n = 7 e n = 8. Por que funciona?
::: resposta
n = 7: 3 + 4 = 7. n = 8: 4 + 4 = 8. Se n é par, n/2 é inteiro e piso e teto valem n/2. Se n é ímpar, n/2 = (n−1)/2 + 0,5, e o piso fica (n−1)/2 e o teto (n+1)/2; somando, n. É a divisão de n itens em duas metades "o mais iguais possível", como no *merge sort*.
:::

## Passo 4: piso dentro de piso (Teorema 15)

Se f é contínua, crescente e "integralizada" (f(x) inteiro só quando x é inteiro), então

⌊f(⌊x⌋)⌋ = ⌊f(x)⌋.

O caso que mais aparece: f(x) = x/m, com m inteiro positivo. Daí

⌊⌊x⌋/m⌋ = ⌊x/m⌋.

Em palavras: dividir por 2 e arredondar, duas vezes seguidas, dá o mesmo que dividir por 4 e arredondar uma vez.

::: pergunta
Calcule ⌊⌊37/2⌋/2⌋ e ⌊37/4⌋. Dão o mesmo?
::: resposta
⌊37/2⌋ = 18, ⌊18/2⌋ = 9. E ⌊37/4⌋ = ⌊9,25⌋ = 9. Dão o mesmo, como o Teorema 15 garante.
:::

## Passo 5: piso e logaritmo, ou quantos bits tem um número

Quantos dígitos binários tem n ≥ 1? Um número com k bits está entre 2ᵏ⁻¹ e 2ᵏ − 1. Tomando lg:

k − 1 ≤ lg n < k, ou seja, ⌊lg n⌋ = k − 1.

Logo n tem **⌊lg n⌋ + 1** bits.

::: pergunta
Quantos bits têm 1, 8, 100 e 1000?
::: resposta
- 1: ⌊lg 1⌋ + 1 = 0 + 1 = 1 bit (1).
- 8: ⌊lg 8⌋ + 1 = 3 + 1 = 4 bits (1000).
- 100: 2⁶ = 64 ≤ 100 < 128 = 2⁷, então ⌊lg 100⌋ = 6 e são 7 bits (1100100).
- 1000: 2⁹ = 512 ≤ 1000 < 1024, então são 10 bits.
:::

::: pergunta
Quantas vezes dá para dividir n por 2 (arredondando para baixo) até chegar em 1? Teste com n = 37.
::: resposta
37 → 18 → 9 → 4 → 2 → 1: cinco divisões. E ⌊lg 37⌋ = 5 (32 ≤ 37 < 64). Em geral, são ⌊lg n⌋ divisões: cada uma apaga o último bit, e o número tem ⌊lg n⌋ + 1 bits. É por isso que a busca binária faz cerca de lg n passos.
:::

::: caderno
Desenhe a reta dos números de −3 a 3, marque x = 1,4 e x = −1,4, e aponte com setas onde ficam o piso e o teto de cada um. Escreva embaixo, com suas palavras, a desigualdade x − 1 < ⌊x⌋ ≤ x.
:::

::: resumo
- ⌊x⌋: maior inteiro ≤ x. ⌈x⌉: menor inteiro ≥ x. Cuidado com negativos.
- x − 1 < ⌊x⌋ ≤ x e x ≤ ⌈x⌉ < x + 1 definem os dois de modo único.
- ⌊x + z⌋ = ⌊x⌋ + z só para z inteiro.
- ⌊⌊x⌋/m⌋ = ⌊x/m⌋.
- n ≥ 1 tem ⌊lg n⌋ + 1 bits.
:::
