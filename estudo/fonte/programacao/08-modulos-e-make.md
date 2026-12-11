---
titulo: Módulos, .h e make
parte: Revisão de Programação 1
material: Slides de C de Prog 1, slides 63 a 72
---

::: tente
Seu programa tem 3 arquivos `.c` e você mudou uma linha em um deles. Precisa recompilar os três? Por quê?
:::

## Passo 1: por que quebrar o programa em arquivos

Um programa de 3.000 linhas num arquivo só é difícil de ler, de testar e de dividir com alguém. A ideia (slide 63):

- cada **módulo** cuida de uma coisa (ex.: geometria);
- quem usa o módulo só precisa conhecer a **interface** (quais funções existem e o que fazem);
- a implementação pode mudar inteira sem quebrar quem usa, desde que a interface fique igual.

## Passo 2: `.h` é o cardápio, `.c` é a cozinha

`cartesiano.h` (a interface):

```c
#ifndef CARTESIANO_H
#define CARTESIANO_H

typedef struct { float x, y; } ponto_t;

/* distância entre dois pontos */
float distancia(ponto_t a, ponto_t b);

#endif
```

`cartesiano.c` (a implementação):

```c
#include <math.h>
#include "cartesiano.h"

float distancia(ponto_t a, ponto_t b)
{
    return sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y));
}
```

`main.c` (quem usa):

```c
#include <stdio.h>
#include "cartesiano.h"

int main(void)
{
    ponto_t a = {0, 0}, b = {3, 4};
    printf("%.1f\n", distancia(a, b));
    return 0;
}
```

Regras:

- `#include <...>` para bibliotecas do sistema; `#include "..."` para os seus arquivos.
- Nunca faça `#include` de um `.c` (slide 64).
- O `#ifndef ... #define ... #endif` é a **guarda de inclusão**: impede que o mesmo `.h` seja colado duas vezes no mesmo arquivo, o que daria erro de tipo redefinido.

## Passo 3: as três etapas

```
gcc -c cartesiano.c          → cartesiano.o
gcc -c main.c                → main.o
gcc cartesiano.o main.o -o main -lm   → main
```

- `-c` quer dizer "só compile, não ligue". Sai um arquivo **objeto** (`.o`), que é código de máquina com "buracos" onde chama funções de outros arquivos.
- A última linha é a **ligação** (*linking*): junta os `.o`, preenche os buracos e gera o executável. O `-lm` liga a biblioteca de matemática, que tem o `sqrt`.

::: pergunta
Você mudou só o `main.c`. Quais dos três comandos precisa rodar de novo?
::: resposta
O segundo (gerar `main.o`) e o terceiro (ligar). O `cartesiano.o` continua válido. Em projetos grandes, essa economia é enorme, e é isso que o `make` automatiza.
:::

::: pergunta
Que tipo de erro aparece se você esquecer de pôr `cartesiano.o` na linha de ligação? Ele vem do compilador ou do ligador?
::: resposta
Do ligador: `undefined reference to 'distancia'`. O `main.c` compilou bem porque o `.h` prometia que `distancia` existe, mas na hora de juntar ninguém entregou o código dela.
:::

## Passo 4: o `make`

Um `Makefile` descreve **o que depende do quê** e **como fazer** (slide 72):

```make
CC = gcc
CFLAGS = -g -std=c90 -Wall

main: main.o cartesiano.o
	$(CC) main.o cartesiano.o -o main -lm

main.o: main.c cartesiano.h
	$(CC) $(CFLAGS) -c main.c

cartesiano.o: cartesiano.c cartesiano.h
	$(CC) $(CFLAGS) -c cartesiano.c

clean:
	rm -f *.o main
```

Cada regra tem a forma:

```
alvo: dependências
<TAB>comando
```

O `make` olha as datas dos arquivos: se uma dependência é **mais nova** que o alvo, refaz o alvo. Se não, pula.

::: cuidado
A linha do comando tem que começar com **TAB**, não com espaços. Com espaços, o `make` reclama de "missing separator".
:::

::: pergunta
Neste Makefile, se você mudar o `cartesiano.h`, o que o `make` recompila?
::: resposta
Tudo: `main.o` e `cartesiano.o` dependem do `.h`, e `main` depende dos dois `.o`. Faz sentido: se a interface mudou, quem usa pode precisar ser recompilado.
:::

::: caderno
Volte ao desenho da página 1 (`oi.c` → executável) e refaça agora com dois arquivos `.c`, mostrando onde entram os `.o` e onde o ligador junta tudo.
:::

::: resumo
- `.h` = interface (protótipos, tipos); `.c` = implementação.
- Guarda de inclusão em todo `.h`.
- `gcc -c` gera `.o`; a ligação junta os `.o` e as bibliotecas.
- `make` só refaz o que mudou. Comandos começam com TAB.
:::
