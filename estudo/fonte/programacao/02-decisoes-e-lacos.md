---
titulo: Decisões e laços
parte: Revisão de Programação 1
material: Slides de C de Prog 1, slides 21 a 39
---

::: tente
Quantas vezes este laço imprime "oi"?

```c
int i;
for (i = 10; i > 0; i = i - 3)
    printf("oi\n");
```
Conte no papel, escrevendo o valor de `i` a cada volta.
:::

## Passo 1: em C, verdadeiro é "diferente de zero"

C não tinha um tipo booleano no padrão antigo. A regra é:

- `0` é falso;
- **qualquer outro número** é verdadeiro.

Por isso `while (1)` é um laço infinito, e `while (666)` também (o slide 22 brinca com isso). E uma comparação como `x < 10` **vale um número**: `1` se é verdade, `0` se não é.

```c
int x = 5;
printf("%d\n", x < 10);   /* imprime 1 */
printf("%d\n", x > 10);   /* imprime 0 */
```

## Passo 2: `if`, `else` e o perigo do `=`

```c
if (nota >= 7)
    printf("aprovado\n");
else if (nota >= 4)
    printf("exame\n");
else
    printf("reprovado\n");
```

::: cuidado
`if (x = 0)` **atribui** 0 a `x` e depois testa o valor 0, que é falso. Nunca entra no `if`, e ainda estraga `x`. O certo é `if (x == 0)`. O `-Wall` avisa: "suggest parentheses around assignment used as truth value".
:::

Sempre use chaves `{ }` quando o bloco tiver mais de uma linha. Sem chaves, só a **primeira** linha depois do `if` pertence a ele:

```c
if (x > 0)
    printf("positivo\n");
    x = 0;            /* roda SEMPRE: a indentação engana */
```

## Passo 3: os três laços

| Laço | Quando usar |
| --- | --- |
| `while (cond) { ... }` | não sei quantas voltas; testa **antes** |
| `do { ... } while (cond);` | preciso rodar pelo menos uma vez; testa **depois** |
| `for (início; cond; passo) { ... }` | sei quantas voltas (contar de 1 a n) |

O `for` é só um `while` arrumado. Estes dois fazem a mesma coisa:

```c
for (i = 1; i <= 5; i++)
    printf("%d ", i);

i = 1;
while (i <= 5) {
    printf("%d ", i);
    i++;
}
```

::: pergunta
Quantas vezes o laço do "Antes de ler, tente" imprime "oi"?
::: resposta
Quatro. Os valores de `i` que passam no teste `i > 0` são 10, 7, 4 e 1. Depois `i` vira −2 e o laço para. Montar a tabela "valor de i | passa no teste?" é o jeito mais seguro de contar voltas.
:::

::: cuidado
O ponto e vírgula escondido: `while (i < 10);` com `;` logo depois do parêntese é um laço **vazio**. Ele repete "nada" para sempre (se `i < 10`), e o bloco de baixo nunca roda dentro do laço. O slide 25 mostra exatamente isso em vermelho.
:::

## Passo 4: `switch`

Quando você compara a mesma variável com vários valores fixos:

```c
switch (dia) {
    case 6:
    case 7:
        printf("fim de semana\n");
        break;
    default:
        printf("dia útil\n");
}
```

O `break` sai do `switch`. Sem ele, a execução **continua** no próximo `case` (isso se chama *fall-through*). No exemplo, os casos 6 e 7 caem de propósito no mesmo `printf`.

::: pergunta
O que imprime, com `x = 2`?

```c
switch (x) {
    case 1: printf("um ");
    case 2: printf("dois ");
    case 3: printf("tres ");
    default: printf("outro ");
}
```
::: resposta
`dois tres outro `. Entra no `case 2` e, sem `break`, segue executando tudo o que vem embaixo.
:::

## Passo 5: `break` e `continue`

- `break` sai do laço inteiro.
- `continue` pula para a próxima volta.

```c
for (i = 1; i <= 10; i++) {
    if (i % 2 == 0) continue;   /* pula os pares */
    if (i > 7) break;           /* para no primeiro ímpar maior que 7 */
    printf("%d ", i);
}
```

::: pergunta
O que esse último trecho imprime?
::: resposta
`1 3 5 7 `. Os pares são pulados pelo `continue`. Quando `i` vira 9 (ímpar e maior que 7), o `break` encerra o laço.
:::

::: pergunta
Escreva no papel um laço que lê números até o usuário digitar 0 e no fim imprime a soma. Qual laço você escolheu e por quê?
::: resposta
Um jeito:

```c
int x, soma = 0;
do {
    scanf("%d", &x);
    soma += x;
} while (x != 0);
printf("%d\n", soma);
```

O `do while` combina porque você precisa ler pelo menos um número antes de saber se é 0. Somar o 0 não muda nada, então pode somar antes de testar. Com `while` também dá, lendo uma vez antes do laço.
:::

::: caderno
Escreva a tabela dos três laços com um exemplo seu de cada, de situações do seu dia (não de números). Ex.: "do while: provar a comida pelo menos uma vez e repetir enquanto estiver sem sal".
:::

::: resumo
- Zero é falso; qualquer outro valor é verdadeiro.
- `=` atribui, `==` compara.
- `for` quando sabe quantas voltas, `while` quando não sabe, `do while` quando precisa de pelo menos uma.
- `switch` sem `break` cai no próximo `case`.
:::
