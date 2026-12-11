---
titulo: Funções e escopo
parte: Revisão de Programação 1
material: Slides de C de Prog 1, slides 9 a 12 (escopo) e 40 a 44 (funções)
---

::: tente
O que este programa imprime?

```c
void dobra(int x) { x = x * 2; }

int main(void) {
    int n = 5;
    dobra(n);
    printf("%d\n", n);
    return 0;
}
```
:::

## Passo 1: uma função é uma receita com nome

```c
int quadrado(int x)
{
    return x * x;
}
```

- `int` antes do nome: o tipo do que a função **devolve**.
- `(int x)`: o **parâmetro**, uma variável que nasce quando a função é chamada.
- `return`: devolve o valor e **sai** da função na hora.

Quem chama faz `int y = quadrado(4);` e `y` vale 16.

Uma função que não devolve nada tem tipo `void`: `void imprime_linha(void) { printf("-----\n"); }`.

## Passo 2: C passa **cópias**

Quando você chama `dobra(n)`, o C copia o **valor** de `n` (5) para dentro do parâmetro `x`. A função mexe na cópia. O `n` de fora não muda.

::: pergunta
Então, o que imprime o programa do "Antes de ler, tente"?
::: resposta
`5`. A função dobrou a cópia `x` (que virou 10) e a cópia morreu quando a função terminou. Para mudar o `n` de verdade, há dois caminhos: devolver o valor (`n = dobra(n);` com `int dobra(int x) { return 2*x; }`) ou passar o endereço de `n` (página de ponteiros, slides 77 e 78).
:::

## Passo 3: declarar antes de usar

O compilador lê o arquivo de cima para baixo. Se `main` chama `eh_par` e `eh_par` só aparece **depois**, ele precisa ser avisado antes com um **protótipo**:

```c
int eh_par(int a);          /* protótipo: só a "assinatura" */

int main(void) {
    if (eh_par(4)) printf("par\n");
    return 0;
}

int eh_par(int a) {         /* a definição de verdade */
    return a % 2 == 0;
}
```

O protótipo termina em `;` e não tem corpo. É exatamente o que vai dentro de um arquivo `.h`, como você verá em módulos.

## Passo 4: escopo, ou "onde a variável existe"

| Tipo | Onde é declarada | Vive até |
| --- | --- | --- |
| Global | fora de qualquer função | o fim do programa |
| Local | dentro de uma função | a função terminar |
| De bloco | dentro de `{ }` (ex.: um `for`) | o bloco fechar |

```c
int total = 0;               /* global: evite (slide 10) */

void soma(int v) {
    int dobro = 2 * v;       /* local: só existe aqui */
    total = total + dobro;
}
```

Por que evitar global? Qualquer função pode mudar a variável, e quando dá errado você não sabe quem foi.

::: pergunta
O que imprime?

```c
int x = 1;
int main(void) {
    int x = 2;
    {
        int x = 3;
        printf("%d ", x);
    }
    printf("%d\n", x);
    return 0;
}
```
::: resposta
`3 2`. Cada `x` de dentro **esconde** o de fora enquanto o bloco está aberto. O `x = 3` morre ao fechar a chave, e o `printf` de baixo vê o `x = 2` da `main`. O global `x = 1` não aparece em lugar nenhum, porque sempre há um `x` mais próximo.
:::

## Passo 5: o slide do fatorial

Os slides 43 e 44 mostram duas versões do fatorial. A segunda é melhor porque trata o caso de erro **primeiro** e sai, e depois o caminho normal fica sem `else` aninhado:

```c
int fatorial(int n)
{
    int i, resultado;
    if (n < 0)
        return 0;        /* erro: não existe fatorial de negativo */
    resultado = 1;
    for (i = 1; i <= n; i++)
        resultado *= i;
    return resultado;
}
```

::: pergunta
`fatorial(13)` com `int` de 32 bits dá um número errado. Por quê?
::: resposta
13! = 6.227.020.800, que é maior que o maior `int` de 32 bits (2.147.483.647). A conta **transborda** (*overflow*) e o resultado sai lixo. Com `long long`, cabe até 20!. Arquitetura de Computadores explica por que o limite é 2³¹ − 1.
:::

::: cuidado
Esquecer o `return` numa função que deveria devolver valor. Compila, mas quem chama recebe lixo. O `-Wall` avisa: "control reaches end of non-void function".
:::

::: caderno
Explique com suas palavras, sem código, por que `dobra(n)` não muda `n`. Use uma analogia sua (fotocópia de um documento, foto de alguém, o que preferir).
:::

::: resumo
- Função = nome + parâmetros + tipo de retorno. `return` sai na hora.
- C passa cópias dos valores. Mudar o parâmetro não muda a variável de fora.
- Protótipo antes do uso; corpo pode vir depois.
- Variável vive no bloco onde nasceu. Global: evite.
:::
