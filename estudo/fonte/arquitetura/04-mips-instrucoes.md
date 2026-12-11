---
titulo: A linguagem do processador: instruções MIPS
parte: O processador
material: Ficha CI1212, item "processadores MIPS". Patterson e Hennessy, Organização e Projeto de Computadores, cap. 2
---

::: tente
Em C você escreve `a = b + c - d;` numa linha. O processador só sabe fazer **uma** operação simples por instrução, com no máximo dois operandos. Quantas instruções essa linha vira?
:::

## Passo 1: registradores

O MIPS tem **32 registradores** de 32 bits, uma memória minúscula e muito rápida dentro do processador. As contas só acontecem entre registradores. Alguns nomes:

| Registrador | Uso |
| --- | --- |
| `$zero` | vale sempre 0 |
| `$s0`–`$s7` | variáveis do programa (preservados entre chamadas) |
| `$t0`–`$t9` | temporários |
| `$a0`–`$a3`, `$v0`–`$v1` | argumentos e retorno de função |
| `$sp`, `$ra` | topo da pilha e endereço de retorno |

## Passo 2: aritmética

```
add $t0, $s1, $s2     # t0 = s1 + s2
sub $s0, $t0, $s3     # s0 = t0 - s3
addi $s0, $s0, 4      # s0 = s0 + 4  (constante "imediata")
```

::: pergunta
E `a = b + c - d;`, com a, b, c, d em `$s0`, `$s1`, `$s2`, `$s3`?
::: resposta
Duas instruções:

```
add $t0, $s1, $s2
sub $s0, $t0, $s3
```
:::

## Passo 3: memória: `lw` e `sw`

Os dados ficam na memória, e o MIPS só os acessa com **load** e **store** (arquitetura *load/store*):

```
lw $t0, 8($s3)     # t0 = memória[s3 + 8]
sw $t0, 12($s3)    # memória[s3 + 12] = t0
```

O endereço é **base + deslocamento**. Num vetor de `int` (4 bytes cada) que começa em `$s3`, `A[i]` está em `$s3 + 4·i`.

::: pergunta
Traduza `A[3] = A[2] + h;`, com o início de A em `$s3` e h em `$s2`.
::: resposta
```
lw  $t0, 8($s3)     # A[2] está em 2*4 = 8
add $t0, $t0, $s2
sw  $t0, 12($s3)    # A[3] está em 3*4 = 12
```
:::

## Passo 4: desvios

```
beq $s0, $s1, L1   # se s0 == s1, vá para L1
bne $s0, $s1, L1   # se s0 != s1, vá para L1
slt $t0, $s0, $s1  # t0 = (s0 < s1) ? 1 : 0
j   L2             # vá para L2, sempre
```

Um `if` em C vira um desvio que **pula** o bloco quando a condição é falsa:

```c
if (i == j) f = g + h; else f = g - h;
```

```
      bne $s3, $s4, Else   # se i != j, pula para o else
      add $s0, $s1, $s2
      j   Fim
Else: sub $s0, $s1, $s2
Fim:
```

## Passo 5: os três formatos de instrução

Toda instrução MIPS tem exatamente 32 bits:

| Formato | Campos (bits) | Exemplo |
| --- | --- | --- |
| R | op(6) rs(5) rt(5) rd(5) shamt(5) funct(6) | `add`, `sub`, `slt` |
| I | op(6) rs(5) rt(5) imediato(16) | `addi`, `lw`, `sw`, `beq` |
| J | op(6) endereço(26) | `j` |

Tamanho fixo e poucos formatos tornam o hardware simples e rápido. É a filosofia **RISC**.

::: pergunta
No formato I, o imediato tem 16 bits em complemento de dois. Qual é o maior deslocamento positivo que um `lw` aceita?
::: resposta
2¹⁵ − 1 = 32.767 bytes. Para endereços mais longe, monta-se o endereço num registrador antes (com `lui` e `ori`, por exemplo).
:::

::: cuidado
Esquecer de multiplicar o índice por 4. Em C, `A[i]` já anda de elemento em elemento (aritmética de ponteiros); em assembly, os endereços são em **bytes**, e `A[i]` está em `base + 4i`.
:::

::: caderno
Escreva um laço `for` simples em C e a tradução em MIPS ao lado, ligando com setas cada parte do `for` (início, condição, passo) às instruções correspondentes.
:::

::: resumo
- 32 registradores; contas só entre registradores.
- `lw`/`sw` com base + deslocamento; vetor de `int`: base + 4i.
- `beq`, `bne`, `slt`, `j` fazem `if` e laços.
- Formatos R, I, J, todos de 32 bits (RISC).
:::
