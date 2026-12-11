---
titulo: Portas lógicas e circuitos, em uma página
parte: Representação e aritmética
material: Ficha CI1212, item "sistemas digitais e processadores" (revisão de CI1210, Projetos Digitais). Patterson e Hennessy, apêndice A (ou B, conforme a edição)
---

::: tente
Como uma máquina feita só de "ligado" e "desligado" consegue **somar** dois números? Pense em somar dois bits: quais são os 4 casos?
:::

## Passo 1: as portas

| Porta | Saída é 1 quando | Em C |
| --- | --- | --- |
| E (AND) | as duas entradas são 1 | `a & b` |
| OU (OR) | pelo menos uma é 1 | `a \| b` |
| NÃO (NOT) | a entrada é 0 | `~a` (num bit) |
| OU exclusivo (XOR) | as entradas são diferentes | `a ^ b` |

Com E, OU e NÃO dá para montar **qualquer** função lógica: escreva a tabela-verdade e, para cada linha com saída 1, faça um E das entradas (negando as que valem 0); depois junte as linhas com OU.

## Passo 2: o meio-somador

Somar dois bits a e b:

| a | b | soma | vai-um |
| --- | --- | --- | --- |
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

Olhe as colunas: soma = a XOR b; vai-um = a AND b. Duas portas.

## Passo 3: o somador completo e o somador de n bits

Para somar números de vários bits, cada posição recebe também o vai-um da posição anterior (cᵢₙ):

- soma = a XOR b XOR cᵢₙ
- vai-um = (a AND b) OR (cᵢₙ AND (a XOR b))

Encadeando 32 desses, um ao lado do outro, sai um somador de 32 bits (*ripple carry*). O vai-um "anda" da direita para a esquerda, e por isso é lento: somadores reais usam *carry lookahead*, que calcula os vai-uns antecipadamente.

::: pergunta
Faça a soma 0110 + 0011 bit a bit, da direita para a esquerda, anotando o vai-um de cada coluna.
::: resposta
- Coluna 0: 0 + 1 + 0 = 1, vai 0.
- Coluna 1: 1 + 1 + 0 = 0, vai 1.
- Coluna 2: 1 + 0 + 1 = 0, vai 1.
- Coluna 3: 0 + 0 + 1 = 1, vai 0.

Resultado: 1001 (6 + 3 = 9).
:::

## Passo 4: o multiplexador

Um **multiplexador** (MUX) escolhe uma entre várias entradas, de acordo com um sinal de seleção. MUX de 2 entradas: saída = (NÃO s AND a) OR (s AND b). Se s = 0, sai a; se s = 1, sai b.

O processador está cheio de MUX: "o segundo operando da ULA vem de um registrador ou da constante da instrução?" é um MUX.

## Passo 5: circuitos com memória

Os circuitos acima são **combinacionais**: a saída depende só das entradas de agora. Para **guardar** um bit, é preciso realimentação: um *flip-flop* guarda um bit e só muda na borda do **relógio** (*clock*). Vários *flip-flops* lado a lado formam um **registrador**.

O relógio dá o ritmo: a cada ciclo, os registradores capturam os resultados dos circuitos combinacionais. Um processador de 3 GHz tem 3 bilhões de ciclos por segundo, ou seja, um ciclo a cada ≈ 0,33 ns.

::: pergunta
Por que o ciclo de relógio não pode ser mais curto do que o tempo que o circuito combinacional mais lento leva para responder?
::: resposta
Porque o registrador captura o valor na borda do relógio. Se o circuito ainda não terminou de calcular, o registrador guarda um valor errado (intermediário). O caminho mais lento (o **caminho crítico**) define o ciclo mínimo. Essa ideia volta no processador monociclo e no pipeline.
:::

::: cuidado
Confundir o E lógico de C (`&&`, que trata o número inteiro como verdadeiro ou falso) com o E bit a bit (`&`, que opera em cada bit). `2 && 1` dá 1; `2 & 1` dá 0.
:::

::: caderno
Desenhe o meio-somador com uma porta XOR e uma AND, e escreva a tabela-verdade ao lado. Depois desenhe um MUX como uma "chave" que escolhe entre duas entradas.
:::

::: resumo
- E, OU, NÃO montam qualquer função. XOR = "diferentes".
- Meio-somador: soma = XOR, vai-um = AND. Encadeie somadores completos para n bits.
- MUX escolhe uma entrada com um sinal de seleção.
- *Flip-flops* guardam bits; o relógio dita quando. O caminho crítico limita o relógio.
:::
