---
titulo: Teste e depuração
parte: Preparo para Programação 2
material: Ficha de Prog 2 (CI1002), item "técnicas de teste e depuração". Slide 98 de Prog 1 (GDB, valgrind, fprintf(stderr))
---

::: tente
Seu programa dá *segmentation fault*. Você tem duas opções: espalhar `printf` pelo código até achar a linha, ou usar uma ferramenta. Quanto tempo cada uma levaria num programa de 2.000 linhas?
:::

## Passo 1: compile para ser depurado

```
gcc -Wall -Wextra -g -o prog prog.c
```

- `-Wextra` liga ainda mais avisos que o `-Wall`.
- `-g` põe no executável o mapa "instrução de máquina ↔ linha do código". Sem ele, as ferramentas não sabem dizer a linha.

## Passo 2: o `gdb`, em 6 comandos

```
gdb ./prog
(gdb) run                 roda até o fim ou até quebrar
(gdb) bt                  mostra a pilha de chamadas: quem chamou quem até o erro
(gdb) break soma          para quando entrar na função soma
(gdb) next                executa a próxima linha (sem entrar em funções)
(gdb) step                executa a próxima linha (entrando em funções)
(gdb) print i             mostra o valor de i
```

Num *segmentation fault*, `run` seguido de `bt` já diz **em que linha** e **por qual caminho de chamadas** o programa morreu. Esses dois comandos resolvem metade dos casos.

## Passo 3: o `valgrind` para memória

```
valgrind --leak-check=full ./prog
```

Ele roda o programa vigiando cada acesso à memória. Mensagens que você vai ver:

| Mensagem | Significa |
| --- | --- |
| `Invalid read of size 4` / `Invalid write` | leu ou escreveu fora de um bloco (índice fora do vetor, uso depois do `free`) |
| `Conditional jump ... depends on uninitialised value` | usou uma variável sem dar valor a ela |
| `definitely lost: 40 bytes in 1 blocks` | vazamento: faltou um `free` |
| `Invalid free()` | `free` duplo ou de algo que não veio do `malloc` |

Cada mensagem vem com a linha do código (por causa do `-g`).

Alternativa mais rápida, embutida no gcc: compilar com `-fsanitize=address` e rodar normalmente. O programa aborta no primeiro acesso inválido, com um relatório.

::: pergunta
O valgrind diz `Invalid write of size 4` na linha `v[i] = 0;` dentro de um laço `for (i = 0; i <= n; i++)`, e `v` foi alocado com `malloc(n * sizeof(int))`. Qual é o erro?
::: resposta
O `<=` faz a última volta escrever em `v[n]`, uma posição depois do fim. O laço deveria ser `i < n`. "Size 4" é o tamanho de um `int`.
:::

## Passo 4: `assert`, a verificação que se escreve no código

```c
#include <assert.h>

int media(int *v, int n)
{
    assert(v != NULL);
    assert(n > 0);
    ...
}
```

Se a condição for falsa, o programa para na hora e diz o arquivo e a linha. Serve para coisas que **nunca** deveriam acontecer se o programa estiver certo. Compilando com `-DNDEBUG`, os `assert` somem.

::: cuidado
Não use `assert` para validar dado do usuário (como um arquivo que não existe). Isso é situação esperada e merece mensagem de erro de verdade. `assert` é para erro de **programação**.
:::

## Passo 5: testar antes de o professor testar

Um jeito simples e que funciona:

1. Escreva arquivos de entrada pequenos e a saída que você **espera** para cada um.
2. Rode: `./prog < teste1.txt > saida1.txt`.
3. Compare: `diff saida1.txt esperado1.txt`. Sem diferença, `diff` não imprime nada.

Que casos testar? Os **casos de borda**: vetor vazio, um elemento só, todos iguais, números negativos, o maior tamanho permitido, linha em branco, arquivo que não existe.

::: pergunta
Para uma função que acha o maior elemento de um vetor, liste quatro casos de teste que pegariam bugs diferentes.
::: resposta
Algumas boas escolhas: (1) um elemento só; (2) o maior na **primeira** posição; (3) o maior na **última** posição (pega o laço que para uma antes); (4) todos negativos (pega quem inicializa o "maior" com 0 em vez do primeiro elemento). Também vale: elementos repetidos, e o vetor vazio (o que a função deve fazer?).
:::

::: caderno
Monte sua "caixa de ferramentas": uma linha para cada ferramenta (`-Wall`, `gdb`, `valgrind`, `assert`, `diff`) dizendo em que situação você a usaria. Escreva do seu jeito.
:::

::: resumo
- Compile com `-Wall -Wextra -g`.
- Segfault: `gdb`, `run`, `bt`.
- Memória: `valgrind --leak-check=full` ou `-fsanitize=address`.
- `assert` para o que nunca deveria acontecer.
- Teste os casos de borda com `diff` contra a saída esperada.
:::
