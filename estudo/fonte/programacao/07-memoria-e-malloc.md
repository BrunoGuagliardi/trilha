---
titulo: Memória dinâmica (malloc e free)
parte: Revisão de Programação 1
material: Slides de C de Prog 1, slides 88 a 104
---

::: tente
Você quer ler `n` números, mas só descobre o `n` quando o programa já está rodando. Com `int v[100];` o que pode dar errado? E se o usuário digitar `n = 1000000`?
:::

## Passo 1: as regiões da memória de um programa

Quando um programa roda, a memória dele é dividida mais ou menos assim (slide 89):

| Região | O que guarda | Quem cuida |
| --- | --- | --- |
| Código (*text*) | as instruções do programa | o sistema |
| Dados (*data*, *bss*) | variáveis globais e `static` | o sistema, do começo ao fim |
| Pilha (*stack*) | variáveis locais e parâmetros | automático: nasce e morre com a função |
| *Heap* | o que você pede com `malloc` | **você**: pede e devolve |

A pilha é pequena (alguns megabytes, em geral). Um vetor local gigante pode estourá-la.

## Passo 2: pedir memória com `malloc`

```c
#include <stdlib.h>

int n, i;
int *v;
scanf("%d", &n);
v = malloc(n * sizeof(int));
if (v == NULL) {
    fprintf(stderr, "sem memória\n");
    exit(1);
}
for (i = 0; i < n; i++)
    v[i] = i;
free(v);
v = NULL;
```

Linha a linha:

1. `malloc(n * sizeof(int))` pede **bytes**. `sizeof(int)` diz quantos bytes um `int` ocupa (em geral 4). Para `n` inteiros, `n * sizeof(int)`.
2. O `malloc` devolve o endereço do começo do bloco, ou `NULL` se não houver memória. **Sempre confira**.
3. Depois disso, `v` funciona como um vetor: `v[i]`.
4. `free(v)` devolve a memória. Depois do `free`, o endereço em `v` não vale mais; pôr `NULL` evita usá-lo por engano.

::: pergunta
Quantos bytes pede `malloc(10 * sizeof(double))`, sabendo que um `double` tem 8 bytes?
::: resposta
80 bytes.
:::

## Passo 3: os três erros clássicos

| Erro | O que é | O que acontece |
| --- | --- | --- |
| Vazamento (*leak*) | esquecer o `free` | o programa vai acumulando memória que não usa mais |
| Uso depois do `free` | usar `v[0]` depois de `free(v)` | comportamento indefinido: às vezes funciona, às vezes quebra |
| *Double free* | dar `free` duas vezes no mesmo bloco | em geral, o programa aborta |

O `valgrind` acha os três (slide 98). Em Prog 2 ele vira seu melhor amigo.

## Passo 4: funções que alocam

Uma função pode alocar e devolver o endereço:

```c
int *cria_vetor(int n)
{
    int *v = malloc(n * sizeof(int));
    return v;       /* pode devolver: o heap não morre com a função */
}
```

Compare com o erro clássico:

```c
int *cria_errado(void)
{
    int v[10];
    return v;       /* ERRADO: v mora na pilha e morre aqui */
}
```

::: pergunta
Os slides 101 e 102 mostram `void liberavetor(int *vet) { free(vet); vet = NULL; }` com o comentário "o valor de vet não vai ser alterado". Por quê?
::: resposta
Porque `vet` dentro da função é uma **cópia** do ponteiro (passagem por cópia, de novo). O `free` funciona, porque a cópia tem o mesmo endereço. Mas `vet = NULL` só zera a cópia. O ponteiro de quem chamou continua com o endereço velho. As alternativas dos slides 103 e 104: passar `int **vet` e fazer `*vet = NULL`, ou fazer a função devolver `NULL` e escrever `v = liberavetor(v);`.
:::

## Passo 5: `calloc`, `realloc`, `memcpy`

- `calloc(n, sizeof(int))`: igual ao `malloc`, mas zera a memória.
- `realloc(v, novo_tamanho)`: aumenta ou diminui um bloco. Pode **mudar o endereço**; por isso: `tmp = realloc(v, ...); if (tmp) v = tmp;`.
- `memcpy(destino, origem, bytes)`: copia bytes de um lugar para outro (slide 97).

::: cuidado
`v = realloc(v, ...)` direto: se o `realloc` falhar, devolve `NULL`, e você perde o único endereço que tinha do bloco antigo (vazamento). Use uma variável temporária.
:::

::: pergunta
Para cada linha, diga se é pilha, heap ou dados:

1. `int x;` dentro da `main`
2. `int *p = malloc(sizeof(int));` (onde mora `p`? e `*p`?)
3. `int contador;` fora de todas as funções
::: resposta
1. Pilha (local da `main`).
2. `p` (o ponteiro) mora na pilha; o inteiro para o qual ele aponta (`*p`) mora no heap.
3. Dados (global; no *bss*, porque começa zerado).
:::

::: caderno
Desenhe as quatro regiões como uma pilha de caixas (como no slide 89) e coloque dentro de cada uma um exemplo de variável de um programa seu.
:::

::: resumo
- Pilha: automática e pequena. Heap: grande e manual.
- `malloc` pede bytes; confira `NULL`; `free` devolve; zere o ponteiro depois.
- Pode devolver endereço do heap; nunca de variável local.
- `valgrind` acha vazamento, uso depois do `free` e *double free*.
:::
