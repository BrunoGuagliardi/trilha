---
titulo: Ponteiros
parte: Revisão de Programação 1
material: Slides de C de Prog 1, slides 73 a 87
---

::: tente
Lembra da função `dobra(int x)` que não mudava `n`? Antes de ler, chute: o que precisaria mudar para ela funcionar?
:::

## Passo 1: toda variável mora num endereço

A memória é uma rua enorme de casinhas numeradas, uma por byte. Quando você declara `int a = 10;`, o C reserva algumas casinhas (4, num `int` comum) e guarda 10 ali. O número da primeira casinha é o **endereço** de `a`.

```c
int a = 10;
printf("%d\n", a);     /* o valor: 10 */
printf("%p\n", (void *) &a);    /* o endereço: algo como 0x7ffd5e8c */
```

`&a` lê-se "o endereço de a".

## Passo 2: ponteiro é uma variável que guarda endereço

```c
int a = 10;
int *p;       /* p é um ponteiro para int */
p = &a;       /* p guarda o endereço de a */
*p = 20;      /* "no endereço que p guarda, escreva 20" */
printf("%d\n", a);   /* 20 */
```

Dois símbolos, dois sentidos:

| Escrito | Lê-se | Resultado |
| --- | --- | --- |
| `&a` | endereço de `a` | um endereço |
| `*p` | o que está no endereço guardado em `p` | um `int` |

O `*` na **declaração** (`int *p;`) só diz o tipo. O `*` numa **expressão** (`*p = 20`) quer dizer "vá até lá".

::: pergunta
O que imprime?

```c
int a = 1, b = 2;
int *p = &a;
*p = 5;
p = &b;
*p = *p + 10;
printf("%d %d\n", a, b);
```
::: resposta
`5 12`. Primeiro `p` aponta para `a` e escreve 5 lá. Depois `p` passa a apontar para `b`, e `*p = *p + 10` faz `b = 2 + 10`.
:::

## Passo 3: a função que muda a variável de fora

Agora o `dobra` funciona (slide 78):

```c
void dobra(int *x)
{
    *x = *x * 2;
}

int main(void) {
    int n = 5;
    dobra(&n);
    printf("%d\n", n);   /* 10 */
    return 0;
}
```

O C continua passando cópia, mas a cópia agora é do **endereço**. Com o endereço, a função consegue ir até o `n` original.

É exatamente por isso que o `scanf` pede `&n`.

::: pergunta
Escreva no papel `void troca(int *a, int *b)` que troca os valores de duas variáveis. Por que `void troca(int a, int b)` não serve?
::: resposta
```c
void troca(int *a, int *b)
{
    int aux = *a;
    *a = *b;
    *b = aux;
}
```
Chama-se com `troca(&x, &y);`. A versão sem ponteiros trocaria só as cópias, e `x` e `y` ficariam iguais.
:::

## Passo 4: ponteiros e vetores são primos

O nome de um vetor, numa expressão, vira o endereço do primeiro elemento:

```c
int v[3] = {10, 20, 30};
int *p = v;          /* o mesmo que p = &v[0] */
printf("%d\n", *(p + 1));   /* 20 */
```

**Aritmética de ponteiros** (slide 79): `p + 1` não soma 1 byte; soma **o tamanho de um `int`**. O C sabe o tipo apontado e anda de elemento em elemento. Por isso `v[i]` é o mesmo que `*(v + i)`.

E por isso o vetor "não é copiado" ao ir para uma função: o que vai é o endereço do começo.

::: pergunta
Nos slides 85 e 86, um `void *p` aponta para um vetor de `int` com 0, 1, 2, …, e o laço faz `p = p + 1` e imprime `*(int *)p`. Sai 0, 16777216, 65536, 256, 1, … Por que só 0, 1 e 2 aparecem certos, e de 4 em 4 linhas?
::: resposta
Num `void *`, o gcc soma de 1 em 1 **byte** (não sabe o tamanho do tipo). Cada `int` ocupa 4 bytes, então o ponteiro só cai no começo de um inteiro a cada 4 voltas. Nas outras, lê 4 bytes "atravessados" entre dois inteiros, e sai um número sem sentido. O slide 87 corrige de dois jeitos: somando `sizeof(int)` ou convertendo para `(int *)` antes de somar 1. Os valores estranhos (16777216 = 2²⁴) vêm da ordem em que o PC guarda os bytes (*little endian*), assunto de Arquitetura.
:::

## Passo 5: ponteiro para struct e a seta

```c
typedef struct { float x, y; } ponto_t;

void move(ponto_t *p, float dx)
{
    p->x = p->x + dx;     /* p->x é o mesmo que (*p).x */
}
```

## Passo 6: `void *` e `NULL`

- `void *` é um ponteiro "genérico": guarda qualquer endereço, mas não dá para usar `*` nele sem converter antes. O `malloc` devolve `void *`.
- `NULL` é o endereço "nenhum lugar". Um ponteiro que ainda não aponta para nada deve valer `NULL`, e é bom conferir antes de usar.

::: cuidado
Ponteiro não inicializado (`int *p; *p = 3;`) aponta para um lugar aleatório. Pode travar (*segmentation fault*) ou, pior, estragar outra variável em silêncio. Inicialize com `NULL` ou com um endereço válido.
:::

::: caderno
Desenhe as caixinhas: `a` com o valor 10 e endereço 1000, e `p` com o valor 1000. Faça uma seta de `p` para `a`. Embaixo, escreva o que `p`, `*p` e `&p` significam, com suas palavras.
:::

::: resumo
- `&x` dá o endereço; `*p` vai até o endereço.
- Para uma função mudar uma variável de fora, passe o endereço.
- `v[i]` é `*(v + i)`; `p + 1` anda um elemento, não um byte.
- `p->campo` é `(*p).campo`.
- Ponteiro sem rumo deve ser `NULL`.
:::
