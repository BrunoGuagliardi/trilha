---
titulo: Bibliotecas e o projeto final
parte: Preparo para Programação 2
material: Ficha de Prog 2 (CI1002), itens "construção de bibliotecas" e "projeto final". Slide 70 de Prog 1 (ligação estática e dinâmica)
---

::: tente
Quando você compila com `-lm`, de onde vem o código do `sqrt`? Você nunca escreveu esse código.
:::

## Passo 1: biblioteca é um pacote de `.o`

Uma biblioteca junta vários arquivos objeto prontos, mais os `.h` que dizem o que tem dentro. O `-lm` manda o ligador procurar a biblioteca `libm` (o `lib` e a extensão ficam implícitos).

Há dois tipos (slide 70):

| | Estática (`.a`) | Dinâmica (`.so` no Linux, `.dll` no Windows) |
| --- | --- | --- |
| Quando entra no programa | na ligação: o código é **copiado** para dentro do executável | na hora de rodar: o sistema carrega e liga |
| Executável | maior, mas independente | menor, mas precisa da biblioteca instalada |
| Corrigir um bug na biblioteca | recompilar todos os programas | trocar só o `.so` |

## Passo 2: criar uma biblioteca estática

Com os arquivos `pilha.c`, `fila.c` e os `.h` deles:

```
gcc -Wall -c pilha.c fila.c                → pilha.o fila.o
ar rcs libestruturas.a pilha.o fila.o      → libestruturas.a
gcc main.c -L. -lestruturas -o main
```

- `ar rcs` empacota os `.o` (o `ar` é um "zip" bem simples).
- `-L.` diz "procure bibliotecas também nesta pasta".
- `-lestruturas` acha `libestruturas.a`.

::: pergunta
Por que a ordem importa em `gcc main.c -lestruturas` versus `gcc -lestruturas main.c`?
::: resposta
O ligador lê da esquerda para a direita e, numa biblioteca estática, só pega os objetos que resolvem referências **já pendentes**. Se a biblioteca vem antes do `main.c`, ainda não há nada pendente, e as funções da `main` ficam com `undefined reference`. Regra prática: bibliotecas no fim da linha.
:::

## Passo 3: como encarar o projeto final

A ficha de Prog 2 pede um projeto de "média ou alta complexidade". O que costuma decidir a nota não é a ideia, é a organização. Uma ordem que funciona:

1. **Leia o enunciado duas vezes** e escreva no caderno, com suas palavras, o que entra e o que sai.
2. **Separe em módulos** antes de programar: quais TADs existem? Escreva só os `.h`, com os protótipos e um comentário por função.
3. **Makefile desde o primeiro dia**, com `-Wall -g`.
4. **Um módulo por vez, testado sozinho**: um `main` de teste para cada TAD antes de juntar.
5. **Valgrind no fim de cada etapa**, não só no fim do projeto.
6. **Versione com git**: um *commit* a cada coisa que funciona. Se quebrar, você volta.

::: pergunta
Por que escrever os `.h` antes de escrever os `.c`?
::: resposta
Porque o `.h` é o contrato entre os módulos. Decidindo primeiro quais funções existem e o que cada uma recebe e devolve, você pode programar e testar cada módulo separadamente (ou dividir com um colega), e os pedaços se encaixam no fim. Mudar a interface depois é caro, porque obriga a mexer em todo mundo que usa.
:::

::: cuidado
O jeito mais comum de afundar num projeto é escrever tudo e só compilar no fim. Aparecem 200 erros de uma vez. Compile a cada função nova.
:::

## Passo 4: o laço que liga as duas disciplinas

Tudo de Prog 1 reaparece aqui: ponteiros (estruturas encadeadas), `malloc` (tamanhos que só se conhecem rodando), módulos e `make` (projeto grande), strings e arquivos (entrada e saída de dados reais). Se uma página dessas ficou fraca, é por ela que vale começar.

::: caderno
Pense num programa pequeno que você usaria (uma lista de tarefas que salva em arquivo, um placar de jogo, um controle de gastos). Escreva só os `.h` dele no caderno: quais módulos, quais funções. Não precisa implementar.
:::

::: resumo
- Biblioteca = vários `.o` empacotados + `.h`.
- Estática (`.a`) entra no executável; dinâmica (`.so`) é carregada ao rodar.
- `ar rcs libX.a *.o`, e ligue com `-L. -lX`, no fim da linha.
- Projeto: interfaces primeiro, Makefile desde o início, um módulo por vez, valgrind sempre, git.
:::
