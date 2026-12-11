---
titulo: Pré-processador e detalhes de C
parte: Preparo para Programação 2
material: Ficha de Prog 2 (CI1002), itens "preprocessador C" e "aspectos avançados da linguagem C". Kernighan e Ritchie, seção 4.11 e cap. 6
---

::: tente
O que imprime?

```c
#define DOBRO(x) x * 2
printf("%d\n", DOBRO(3 + 1));
```
Faça a conta no papel antes de ler.
:::

## Passo 1: o pré-processador é um "localizar e substituir"

Antes de compilar, o pré-processador lê as linhas que começam com `#` e **edita o texto**:

- `#include "x.h"` cola o conteúdo de `x.h` ali.
- `#define TAM 100` troca toda ocorrência de `TAM` por `100`.

Ele não entende C. Só troca texto. Dá para ver o resultado com `gcc -E arquivo.c`.

## Passo 2: macros com parâmetro e a armadilha dos parênteses

`DOBRO(3 + 1)` vira, letra por letra, `3 + 1 * 2`.

::: pergunta
Então quanto dá o programa do "Antes de ler, tente"?
::: resposta
`5`, e não 8. A multiplicação vem antes: `3 + (1 * 2)`. A correção é pôr parênteses em tudo: `#define DOBRO(x) ((x) * 2)`.
:::

::: cuidado
Macro com argumento que tem efeito colateral: `#define QUAD(x) ((x) * (x))` com `QUAD(i++)` vira `((i++) * (i++))`, que incrementa `i` duas vezes (e é comportamento indefinido). Para cálculos, prefira uma função.
:::

## Passo 3: compilação condicional

```c
#ifdef DEBUG
    fprintf(stderr, "x = %d\n", x);
#endif
```

Esse `fprintf` só existe se `DEBUG` estiver definido. Dá para definir na linha de comando: `gcc -DDEBUG prog.c`. Assim você liga e desliga mensagens de depuração sem apagar código.

A **guarda de inclusão** (`#ifndef X_H / #define X_H / #endif`) da página de módulos é o mesmo mecanismo.

## Passo 4: `static`, em dois sentidos

1. **Variável local `static`**: guarda o valor entre chamadas.

```c
int proximo_id(void)
{
    static int id = 0;   /* inicializada uma vez só */
    id++;
    return id;
}
```

2. **Função ou variável global `static`**: só é visível **dentro do arquivo** `.c`. É o jeito de C esconder funções auxiliares de um módulo (como `private` em outras linguagens).

::: pergunta
Chamando `proximo_id()` três vezes, quais valores saem? E se tirar o `static`?
::: resposta
Com `static`: 1, 2, 3. Sem `static`: 1, 1, 1, porque `id` nasceria de novo (valendo 0) a cada chamada.
:::

## Passo 5: `enum` e `union`

`enum` dá nomes a números:

```c
enum cor { VERMELHO, VERDE, AZUL };   /* valem 0, 1, 2 */
enum cor c = VERDE;
```

`union` guarda campos diferentes **no mesmo lugar** da memória: só um vale por vez. É usado para economizar memória ou reinterpretar bytes. Raro no dia a dia, mas aparece.

## Passo 6: operadores de bits

Muito usados em Prog 2 e em Arquitetura:

| Operador | Faz | Exemplo (com 8 bits) |
| --- | --- | --- |
| `a & b` | E bit a bit | `1100 & 1010 = 1000` |
| `a \| b` | OU bit a bit | `1100 \| 1010 = 1110` |
| `a ^ b` | OU exclusivo | `1100 ^ 1010 = 0110` |
| `~a` | inverte todos os bits | `~00001111 = 11110000` |
| `a << k` | empurra `k` bits para a esquerda (multiplica por 2ᵏ) | `3 << 2 = 12` |
| `a >> k` | empurra para a direita (divide por 2ᵏ, para não negativos) | `12 >> 2 = 3` |

::: pergunta
Como testar se o bit 3 (contando do 0, da direita) de `x` está ligado?
::: resposta
`if (x & (1 << 3))`. O `1 << 3` é `00001000`; o `&` zera todos os bits de `x` menos o 3. Se sobrar algo diferente de zero, o bit estava ligado.
:::

## Passo 7: ponteiro para função

Uma função também tem endereço. Isso permite passar "o que fazer" como parâmetro. O exemplo clássico é o `qsort` da biblioteca:

```c
#include <stdlib.h>

int compara(const void *a, const void *b)
{
    int x = *(const int *) a, y = *(const int *) b;
    return (x > y) - (x < y);   /* negativo, 0 ou positivo */
}

int v[5] = {4, 1, 3, 5, 2};
qsort(v, 5, sizeof(int), compara);   /* v vira 1 2 3 4 5 */
```

O `qsort` não sabe comparar nada sozinho: ele chama a sua `compara` toda vez que precisa decidir quem vem antes.

::: pergunta
O que mudar em `compara` para ordenar do maior para o menor?
::: resposta
Inverter o sinal do resultado: `return (x < y) - (x > y);`. (Evite `return y - x;`: com números muito grandes, a subtração pode transbordar.)
:::

::: caderno
Escreva três usos diferentes da palavra `static` que você viu aqui, cada um com um exemplo de uma linha e uma frase sua dizendo o que muda.
:::

::: resumo
- O pré-processador troca texto. Macro: parênteses em tudo, ou use função.
- `#ifdef DEBUG` liga e desliga código na compilação.
- `static` local guarda valor; `static` global esconde do resto do programa.
- `& | ^ ~ << >>` mexem em bits.
- Ponteiro para função: passar "o que fazer" (ex.: `qsort`).
:::
