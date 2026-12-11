---
titulo: Do código ao programa que roda
parte: Revisão de Programação 1
material: Slides de C de Prog 1 (Bona e Castilho), slides 3 a 8 e 13 a 20
---

::: tente
Você digita `gcc oi.c -o oi` e depois `./oi`. Quantos arquivos existem na pasta depois disso, e qual deles o computador realmente executa?
:::

## Passo 1: o menor programa possível

```c
#include <stdio.h>

int main(void)
{
    printf("Oi, mundo\n");
    return 0;
}
```

Leia de cima para baixo:

- `#include <stdio.h>` não é C "de verdade": é um recado para o **pré-processador**, que cola ali o arquivo `stdio.h`. É nele que está avisado que `printf` existe.
- `int main(void)` é a função por onde o programa começa. Todo programa em C tem exatamente uma `main`.
- `printf("Oi, mundo\n");` escreve na tela. O `\n` é a quebra de linha.
- `return 0;` devolve 0 para o sistema operacional. Zero quer dizer "deu tudo certo"; outro número é código de erro.

## Passo 2: compilar e rodar

O arquivo `oi.c` é texto. O processador não lê texto: ele lê instruções de máquina. O `gcc` faz a tradução.

```
gcc oi.c -o oi -std=c90 -Wall -g
./oi
```

| Pedaço | O que faz |
| --- | --- |
| `-o oi` | nome do executável que vai sair (sem isso, sai `a.out`) |
| `-Wall` | liga os avisos (*warnings*). Leia todos: muitos são bugs |
| `-g` | guarda informação para o depurador (gdb, valgrind) |
| `-std=c90` | usa o padrão C90, como nos slides. Em Prog 2 vale conferir qual padrão o professor pede |
| `-lm` | liga a biblioteca de matemática (precisa para `sqrt`, `pow`) |

E o `./` em `./oi` diz "o programa `oi` que está **nesta** pasta".

::: pergunta
Depois de `gcc oi.c -o oi` e `./oi`, quantos arquivos há na pasta e qual é executado?
::: resposta
Dois: `oi.c` (o texto que você escreveu) e `oi` (o executável). O computador executa `oi`. Se você mudar o `oi.c` e esquecer de compilar de novo, vai rodar a versão velha. Esse é um dos erros mais comuns de quem está começando.
:::

## Passo 3: variáveis têm tipo

Em C, toda variável é declarada com um tipo antes de ser usada:

```c
int idade = 20;        /* inteiro */
float altura = 1.75;   /* número com vírgula (precisão simples) */
double pi = 3.14159;   /* número com vírgula (precisão dupla) */
char letra = 'A';      /* um caractere, que no fundo é um inteiro pequeno */
```

O tipo diz duas coisas: **quantos bytes** a variável ocupa e **como interpretar** esses bytes.

Uma pegadinha clássica é a divisão entre inteiros:

```c
int a = 7, b = 2;
printf("%d\n", a / b);          /* imprime 3, não 3.5 */
printf("%f\n", (float)a / b);   /* imprime 3.500000 */
```

Quando os dois lados da divisão são `int`, o resultado é `int`, e a parte decimal é jogada fora. O `(float)` é um *cast*: converte `a` para `float` antes da conta.

::: pergunta
O que imprime `printf("%d", 9 / 4 * 4);`?
::: resposta
`8`. Primeiro `9 / 4` dá `2` (divisão inteira), depois `2 * 4` dá `8`. A ordem é da esquerda para a direita, porque `/` e `*` têm a mesma precedência.
:::

## Passo 4: ler e escrever

`printf` escreve. `scanf` lê. Os dois usam "códigos de formato":

| Formato | Tipo |
| --- | --- |
| `%d` | `int` |
| `%f` | no `printf`, serve para `float` e `double`; no `scanf`, `%f` lê `float` e `%lf` lê `double` |
| `%c` | `char` |
| `%s` | string |

```c
int n;
scanf("%d", &n);
printf("Você digitou %d\n", n);
```

O `&` em `&n` é "o endereço de n". O `scanf` precisa saber **onde** guardar o número, não quanto `n` vale agora. Isso vai fazer todo o sentido na página de ponteiros.

::: cuidado
Esquecer o `&` no `scanf`: `scanf("%d", n);` compila (talvez com aviso) e quebra em tempo de execução, porque o `scanf` vai escrever num endereço aleatório. Com `-Wall`, o gcc costuma avisar. Por isso o `-Wall` sempre.
:::

::: pergunta
O `scanf` devolve um número. O que ele significa? (Dica: slide 20.)
::: resposta
Quantos valores ele conseguiu ler com sucesso. `scanf("%d %d", &a, &b)` devolve 2 se leu os dois. Isso é muito usado em laços: `while (scanf("%d", &x) == 1) { ... }` lê até a entrada acabar ou vir algo que não é número.
:::

::: pergunta
Qual é a diferença entre `'A'` e `"A"` em C?
::: resposta
`'A'` (aspas simples) é um `char`: um único número (65 na tabela ASCII). `"A"` (aspas duplas) é uma string: um vetor com dois caracteres, `'A'` e o terminador `'\0'`. A página de strings explica o `'\0'`.
:::

::: caderno
Desenhe o caminho: `oi.c` → (pré-processador) → (compilador) → (ligador) → `oi`. Embaixo de cada seta, escreva com uma frase sua o que acontece ali. A página de módulos e make volta nesse desenho.
:::

::: resumo
- C é compilado: o texto vira executável pelo `gcc`. Mudou o código, compile de novo.
- Use `-Wall -g` sempre. Aviso do compilador é bug avisado antes.
- `int / int` dá `int`. Para ter vírgula, converta um dos lados.
- `scanf` precisa do endereço (`&`) da variável.
:::
