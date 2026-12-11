---
titulo: Descrições recursivas
parte: Parte I. Indução
material: Notas do Renato Carmo, unidades 13 a 15 (p. 41 a 48), Teoremas 18 a 21. Exercícios: apêndice A.5.1
---

::: tente
Sem fazer conta de logaritmo: como você descobre quantos dígitos tem 4.096 só "cortando" o último dígito de cada vez?
:::

## Passo 1: definir uma função usando ela mesma

Uma **descrição recursiva** define f(n) a partir de valores **menores** de f, mais um ou mais casos de parada.

```
          ⎧ 1,               se n < 10
d(n) =    ⎨
          ⎩ d(⌊n/10⌋) + 1,   se n ≥ 10
```

d(n) conta os dígitos decimais de n: ⌊n/10⌋ apaga o último dígito, e o "+1" conta o dígito apagado.

d(4096) = d(409) + 1 = d(40) + 2 = d(4) + 3 = 1 + 3 = 4.

É exatamente uma função recursiva em C:

```c
int d(int n)
{
    if (n < 10) return 1;
    return d(n / 10) + 1;
}
```

## Passo 2: as versões em binário (unidades 13 e 14)

Trocando 10 por 2, as notas definem

```
          ⎧ 1,               se n = 1
l(n) =    ⎨
          ⎩ l(⌊n/2⌋) + 1,    se n > 1
```

que conta os **bits** de n. E o Teorema 19 diz que l(n) = ⌊lg n⌋ + 1, a mesma fórmula que vimos em piso e teto.

A ponte entre "a descrição recursiva" e "a fórmula fechada" é sempre uma **prova por indução**: a base é o caso de parada, e a HI é aplicada ao valor menor (⌊n/2⌋), por isso costuma ser indução **forte**.

::: pergunta
Calcule l(13) pela definição recursiva e confira com ⌊lg 13⌋ + 1.
::: resposta
l(13) = l(6) + 1 = l(3) + 2 = l(1) + 3 = 4. E 8 ≤ 13 < 16, então ⌊lg 13⌋ = 3 e 3 + 1 = 4. (13 em binário é 1101.)
:::

## Passo 3: o esqueleto da prova de "recursiva = fechada"

Para provar d(n) = ⌊log₁₀ n⌋ + 1 para todo n ≥ 1 (o análogo decimal):

- **Base**: para 1 ≤ n < 10, d(n) = 1 e ⌊log₁₀ n⌋ = 0. Confere.
- **Passo** (indução forte): seja n ≥ 10 e suponha a fórmula para todos os valores de 1 a n − 1. Como 1 ≤ ⌊n/10⌋ < n, a HI dá d(⌊n/10⌋) = ⌊log₁₀ ⌊n/10⌋⌋ + 1. Então

  d(n) = ⌊log₁₀ ⌊n/10⌋⌋ + 2.

  Falta mostrar ⌊log₁₀ ⌊n/10⌋⌋ + 1 = ⌊log₁₀ n⌋. É aqui que entram as ferramentas de piso e teto (Teorema 15 e a desigualdade do piso).

A prova do Teorema 19 (exercício 76 das notas) segue exatamente esse roteiro, com 2 no lugar de 10. Faça-a você: é um ótimo treino.

::: pergunta
Por que a indução precisa ser forte aqui?
::: resposta
Porque, para provar o caso n, usamos o caso ⌊n/10⌋, que não é n − 1. A indução simples só dá o caso imediatamente anterior.
:::

## Passo 4: outras descrições que aparecem

| Função | Descrição recursiva | Conta o quê |
| --- | --- | --- |
| fatorial | 0! = 1; n! = n·(n−1)! | produtos |
| soma dos dígitos | s(0) = 0; s(n) = s(⌊n/10⌋) + (n mod 10) | dígitos somados |
| número de 1s em binário | b(0) = 0; b(n) = b(⌊n/2⌋) + (n mod 2) | Teorema 21 das notas |
| Fibonacci | F(0) = 0; F(1) = 1; F(n) = F(n−1) + F(n−2) | próxima unidade de recorrências |

::: pergunta
Calcule b(13) pela definição e confira contando os 1s de 1101.
::: resposta
b(13) = b(6) + 1 = b(3) + 0 + 1 = b(1) + 1 + 1 = b(0) + 1 + 2 = 3. E 1101 tem três 1s.
:::

::: cuidado
Esquecer o caso de parada, ou escolher um que a recursão nunca atinge. Ex.: definir l(n) = l(⌊n/2⌋) + 1 "para todo n ≥ 0", sem caso base: l(1) = l(0) + 1, e l(0) = l(0) + 1, que chama l(0) de novo, para sempre. Em C, isso é um *stack overflow*.
:::

::: caderno
Invente uma descrição recursiva sua (por exemplo, "número de vezes que dá para dividir n por 3"), calcule para três valores e chute uma fórmula fechada. Não precisa provar ainda.
:::

::: resumo
- Descrição recursiva: casos de parada + valor em termos de valores menores.
- É uma função recursiva em C.
- "Recursiva = fórmula fechada" se prova por indução (em geral forte), com a HI no valor menor.
- l(n) = ⌊lg n⌋ + 1 bits; b(n) = número de 1s.
:::
