---
titulo: Ponteiros avançados e matrizes dinâmicas
parte: Preparo para Programação 2
material: Ficha de Prog 2 (CI1002), item "aplicações avançadas de ponteiros". Slides 103 e 104 de Prog 1 (ponteiro para ponteiro)
---

::: tente
Como um programa recebe as palavras que você digita depois do nome dele, como em `./copia origem.txt destino.txt`?
:::

## Passo 1: ponteiro para ponteiro

Se `int *p` guarda o endereço de um `int`, `int **pp` guarda o endereço de um `int *`.

```c
int a = 5;
int *p = &a;
int **pp = &p;
**pp = 9;          /* vai até p, depois até a: a vira 9 */
```

Para que serve? Para uma função **mudar um ponteiro** de quem chamou, como no slide 103:

```c
void libera(int **v)
{
    free(*v);
    *v = NULL;      /* agora muda o ponteiro de quem chamou */
}
/* chamada: libera(&vetor); */
```

É a mesma lógica do `dobra(int *x)`: para mudar algo de fora, passe o endereço desse algo. Se o "algo" já é um ponteiro, o endereço dele é um ponteiro para ponteiro.

## Passo 2: `argc` e `argv`

```c
int main(int argc, char *argv[])
{
    int i;
    for (i = 0; i < argc; i++)
        printf("argv[%d] = %s\n", i, argv[i]);
    return 0;
}
```

Rodando `./copia origem.txt destino.txt`:

| | valor |
| --- | --- |
| `argc` | 3 |
| `argv[0]` | `"./copia"` |
| `argv[1]` | `"origem.txt"` |
| `argv[2]` | `"destino.txt"` |

`argv` é um vetor de strings, ou seja, um vetor de `char *`. Por isso também se escreve `char **argv`.

::: pergunta
Seu programa precisa de exatamente dois nomes de arquivo. Que teste ele deve fazer logo no começo da `main`?
::: resposta
```c
if (argc != 3) {
    fprintf(stderr, "uso: %s origem destino\n", argv[0]);
    return 1;
}
```
`argc` conta também o nome do programa, por isso 3.
:::

## Passo 3: matriz dinâmica, jeito 1 (vetor de linhas)

Para uma matriz `L × C` de tamanho decidido na hora:

```c
int **m = malloc(L * sizeof(int *));     /* L ponteiros, um por linha */
for (i = 0; i < L; i++)
    m[i] = malloc(C * sizeof(int));      /* cada linha com C inteiros */

m[2][3] = 7;                             /* usa como matriz normal */

for (i = 0; i < L; i++)
    free(m[i]);                          /* libera cada linha */
free(m);                                 /* e depois o vetor de linhas */
```

(Num programa de verdade, confira cada `malloc` contra `NULL`.)

## Passo 4: matriz dinâmica, jeito 2 (um bloco só)

```c
int *m = malloc(L * C * sizeof(int));
m[i * C + j] = 7;       /* elemento da linha i, coluna j */
free(m);
```

Um `malloc`, um `free`, e a memória fica contínua (mais rápida por causa da cache, assunto de Arquitetura). O custo é calcular o índice `i * C + j` à mão.

::: pergunta
Numa matriz 4 × 5 guardada num bloco só, em que posição do vetor fica o elemento da linha 2, coluna 3?
::: resposta
2 × 5 + 3 = 13. Pense: antes da linha 2 há duas linhas inteiras (10 elementos), e na linha 2 há mais 3 antes da coluna 3.
:::

::: pergunta
No jeito 1, por que é preciso liberar as linhas **antes** de liberar `m`?
::: resposta
Porque os endereços das linhas estão guardados dentro de `m`. Se você libera `m` primeiro, não pode mais ler `m[i]` (seria uso depois do `free`), e as linhas vazam.
:::

::: cuidado
`sizeof(int *)` e `sizeof(int)` são diferentes (em máquinas de 64 bits, em geral 8 e 4). No primeiro `malloc` do jeito 1, o vetor guarda **ponteiros**, então é `sizeof(int *)`. Um truque que evita esse erro: `m = malloc(L * sizeof *m);`, que usa o tipo do próprio `m`.
:::

::: caderno
Desenhe as duas formas de matriz 3 × 4: a de vetor de linhas (um vetor de setas, cada seta para uma linha) e a de bloco único (12 caixinhas seguidas, com as linhas marcadas). Escreva embaixo uma vantagem de cada.
:::

::: resumo
- `int **pp` aponta para um `int *`. Serve para uma função mudar um ponteiro de fora.
- `argc` conta os argumentos (incluindo o nome do programa); `argv` é um vetor de strings.
- Matriz dinâmica: vetor de linhas (`m[i][j]`) ou bloco único (`m[i*C + j]`).
- Libere de dentro para fora.
:::
