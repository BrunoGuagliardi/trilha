---
titulo: Pipeline e hazards
parte: O processador
material: Ficha CI1212, item "pipeline: hazards, exceções e desempenho". Patterson e Hennessy, Organização e Projeto de Computadores, seções 4.5 a 4.9
---

::: tente
Na lavanderia, com uma lavadora (30 min), uma secadora (30 min) e uma mesa de passar (30 min), quanto tempo levam 4 cestos se você espera um cesto terminar tudo para começar o próximo? E se colocar o segundo na lavadora assim que o primeiro for para a secadora?
:::

## Passo 1: a ideia da linha de montagem

Sequencial: 4 cestos × 90 min = 360 min.

Em pipeline: o primeiro cesto sai em 90 min, e depois sai um a cada 30 min: 90 + 3·30 = **180 min**.

Cada cesto continua levando 90 min (a **latência** não muda), mas sai **mais cesto por hora** (a **vazão** aumenta).

No MIPS, as 5 etapas (IF, ID, EX, MEM, WB) viram 5 estágios. Com o pipeline cheio, termina **uma instrução por ciclo** (CPI ideal = 1), e o ciclo é o do estágio mais lento.

::: pergunta
Com 5 estágios de 200 ps cada, quanto tempo levam 1.000 instruções sem nenhum problema?
::: resposta
A primeira termina em 5·200 = 1.000 ps; as outras 999 saem uma a cada 200 ps: 1.000 + 999·200 = 200.800 ps ≈ 200,8 ns. Sem pipeline (monociclo de 800 ps), seriam 800 ns: quase 4 vezes mais lento.
:::

## Passo 2: os três tipos de hazard

Um **hazard** é algo que impede a próxima instrução de entrar no ciclo certo.

| Hazard | Causa | Na lavanderia |
| --- | --- | --- |
| Estrutural | duas instruções querem o mesmo recurso ao mesmo tempo | lavadora e secadora numa máquina só |
| De dados | uma instrução precisa de um resultado que ainda não ficou pronto | precisa da meia que ainda está secando |
| De controle | um desvio: só se sabe a próxima instrução depois de decidir | não se sabe qual cesto vem até alguém decidir |

## Passo 3: hazard de dados e encaminhamento

```
add $s0, $t0, $t1
sub $t2, $s0, $t3     # precisa de $s0, que o add só grava no WB
```

O `sub` lê `$s0` no ID, mas o `add` só escreve no WB, três estágios depois. Soluções:

- **Bolha** (*stall*): segurar o `sub` até o valor estar pronto. Funciona, mas perde ciclos.
- **Encaminhamento** (*forwarding*): o resultado sai da ULA no fim do EX; um caminho extra o leva direto para a entrada da ULA da instrução seguinte, sem esperar o WB. Aqui, zero bolhas.

O caso que o encaminhamento não resolve sozinho: **load seguido de uso**.

```
lw  $s0, 0($t1)
sub $t2, $s0, $t3
```

O `lw` só tem o dado no fim do MEM, e o `sub` precisa dele no começo do EX, um ciclo antes. Uma bolha é inevitável, a menos que o compilador **reordene** as instruções e coloque outra, independente, no meio.

::: pergunta
Quantas bolhas no trecho abaixo, com encaminhamento?

```
lw  $t0, 0($s0)
add $t1, $t0, $t0
lw  $t2, 4($s0)
add $t3, $t2, $t1
```
Dá para reordenar para eliminar as bolhas?
::: resposta
Duas: cada `add` usa o resultado do `lw` imediatamente anterior. Reordenando, com os dois `lw` primeiro:

```
lw  $t0, 0($s0)
lw  $t2, 4($s0)
add $t1, $t0, $t0
add $t3, $t2, $t1
```

Agora entre cada `lw` e seu uso há outra instrução, e o encaminhamento resolve. Zero bolhas. (O segundo `add` usa `$t1` do `add` anterior, que o encaminhamento da ULA cobre.)
:::

## Passo 4: hazard de controle e previsão de desvio

No `beq`, a próxima instrução depende da comparação. Esperar custa ciclos em todo desvio (e laços têm desvios o tempo todo). Solução: **prever** (por exemplo, "o desvio que voltou no laço da última vez vai voltar de novo") e, se errar, descartar as instruções que entraram por engano. Preditores modernos acertam acima de 90% em muitos programas.

## Passo 5: exceções

Uma instrução pode dar erro no meio do pipeline (overflow, instrução inválida, falta de página). O processador precisa descartar as instruções que vieram depois, salvar o endereço da que falhou e desviar para o tratador do sistema operacional, como se as instruções tivessem executado uma de cada vez. Isso se chama **exceção precisa**.

::: cuidado
Pipeline não diminui o tempo de **uma** instrução; diminui o tempo do **programa**, aumentando a vazão. E mais estágios não é sempre melhor: mais estágios significam mais registradores entre estágios e hazards mais caros.
:::

::: caderno
Desenhe o diagrama de pipeline (instruções nas linhas, ciclos nas colunas, as siglas IF ID EX MEM WB em diagonal) para o trecho com `lw` seguido de `sub`, e marque a bolha.
:::

::: resumo
- Pipeline: sobrepõe instruções; latência igual, vazão maior; CPI ideal 1.
- Hazards: estrutural, de dados, de controle.
- Dados: encaminhamento; *load-use* precisa de 1 bolha ou reordenação.
- Controle: previsão de desvio.
- Exceções precisas: tudo parece ter executado em ordem.
:::
