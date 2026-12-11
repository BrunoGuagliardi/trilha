---
titulo: Vetores e strings
parte: Revisão de Programação 1
material: Slides de C de Prog 1, slides 51 a 62
---

::: tente
O slide 53 mostra um programa que funciona com 6 números e explode com 20, com a mensagem `*** stack smashing detected ***`. Antes de ler: o que você acha que aconteceu?
:::

## Passo 1: vetor é uma fila de caixas iguais

```c
int v[5];        /* 5 inteiros, um do lado do outro na memória */
v[0] = 10;       /* o primeiro é o 0 */
v[4] = 50;       /* o último é o 4, não o 5 */
```

Um vetor de tamanho `N` vai de `v[0]` até `v[N-1]`.

O jeito padrão de percorrer:

```c
#define TAM 5
int i, v[TAM];
for (i = 0; i < TAM; i++)
    v[i] = i * i;
```

Repare no `<` (e não `<=`): com `i <= TAM`, a última volta escreve em `v[5]`, que **não existe**.

## Passo 2: C não confere o índice

Escrever em `v[5]` num vetor de 5 posições **compila e roda**. O C escreve na memória logo depois do vetor, por cima do que estiver lá: outra variável, ou dados de controle da função.

::: pergunta
Então o que aconteceu no slide 53?
::: resposta
O programa tinha um vetor de tamanho fixo pequeno (menor que 20) e leu 20 números para dentro dele, sem conferir o limite. Os números a mais foram escritos por cima da pilha, incluindo uma "sentinela" que o gcc coloca para detectar isso. Na saída da função, a sentinela estava alterada, e o programa abortou com *stack smashing detected*. Com 6 números ainda cabia.
:::

::: cuidado
Às vezes escrever fora do vetor **não** dá erro nenhum e o programa parece funcionar. Isso é pior: o bug fica escondido. O `valgrind` e a opção `-fsanitize=address` do gcc ajudam a achar esse tipo de erro (página de teste e depuração).
:::

## Passo 3: vetor em função

```c
int soma(int v[], int n)
{
    int i, s = 0;
    for (i = 0; i < n; i++)
        s += v[i];
    return s;
}
```

Dois detalhes que caem em prova:

1. A função **não sabe** o tamanho do vetor. Por isso passamos `n` junto.
2. Vetor **não é copiado** quando vai para a função (slide 51). A função recebe o endereço do começo. Se ela mudar `v[0]`, muda o vetor original. A página de ponteiros explica por quê.

## Passo 4: `char` é um número pequeno

```c
char c = 'A';
printf("%c %d\n", c, c);     /* A 65 */
printf("%c\n", c + 1);       /* B */
```

Cada caractere é guardado como um número da tabela ASCII. `'0'` é 48, `'A'` é 65, `'a'` é 97.

::: pergunta
Se `c` contém um dígito, como `'7'`, como obter o número 7?
::: resposta
`c - '0'`. Como os dígitos são consecutivos na tabela ASCII, `'7' - '0'` = 55 − 48 = 7. Essa conta aparece o tempo todo em Prog 2 para converter texto em número.
:::

## Passo 5: string é um vetor de `char` com um `'\0'` no fim

```c
char s[3] = "oi";      /* guarda 'o', 'i', '\0' */
```

O `'\0'` (caractere de valor zero) marca **onde a string acaba**. Todas as funções de string param quando o encontram. Por isso "oi" precisa de **3** posições, não 2 (slide 56).

Funções de `<string.h>`:

| Função | O que faz |
| --- | --- |
| `strlen(s)` | conta os caracteres antes do `'\0'` |
| `strcpy(destino, origem)` | copia a origem para o destino |
| `strcmp(a, b)` | 0 se iguais; negativo se `a` vem antes em ordem; positivo se depois |
| `strcat(destino, origem)` | gruda a origem no fim do destino |

::: cuidado
`if (a == b)` com strings compara **endereços**, não o texto. Para comparar texto, `if (strcmp(a, b) == 0)`.
:::

::: cuidado
`strcpy` e `strcat` não sabem o tamanho do destino. Se a origem for maior, escrevem por cima de outras variáveis (o bug "aaaaabbbbb" dos slides 59 a 61). Em Prog 2 vamos usar `strncpy`, `snprintf` e conferir tamanhos.
:::

::: pergunta
`char nome[10];` Qual é o maior nome que cabe com segurança?
::: resposta
9 letras. A décima posição fica para o `'\0'`.
:::

::: pergunta
Quanto vale `strlen("casa")` e quantos bytes `"casa"` ocupa na memória?
::: resposta
`strlen` dá 4; a string ocupa 5 bytes (4 letras + `'\0'`).
:::

::: caderno
Desenhe a memória de `char s[6] = "gato";` em 6 caixinhas, com o que há em cada uma. Depois desenhe o que acontece com `strcpy(s, "cachorro");` e marque com X as caixas que não eram de `s`.
:::

::: resumo
- Vetor de N posições: índices de 0 a N−1. C não confere limites.
- Vetor passado para função não é copiado; mande o tamanho junto.
- `char` é número. `c - '0'` converte dígito.
- String = vetor de `char` terminado em `'\0'`. Reserve espaço para ele.
- Compare strings com `strcmp`, nunca com `==`.
:::
