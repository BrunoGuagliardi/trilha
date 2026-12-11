---
titulo: Processador monociclo e multiciclo
parte: O processador
material: Ficha CI1212, item "processadores MIPS monociclo e multiciclo". Patterson e Hennessy, Organização e Projeto de Computadores, seções 4.1 a 4.4
---

::: tente
Uma lavanderia tem uma máquina que lava, seca e passa, tudo junto, em 2 horas por cesto. Lavar uma camiseta leva o mesmo tempo que lavar um edredom. Qual é o problema dessa máquina?
:::

## Passo 1: as etapas de uma instrução

Toda instrução MIPS passa, mais ou menos, por estas etapas:

1. **Busca** (IF): lê a instrução da memória no endereço do PC; PC = PC + 4.
2. **Decodificação** (ID): descobre qual instrução é e lê os registradores.
3. **Execução** (EX): a ULA calcula (soma, compara, calcula endereço).
4. **Memória** (MEM): `lw` lê, `sw` escreve.
5. **Escrita** (WB): grava o resultado num registrador.

Nem toda instrução usa todas: `add` não usa MEM; `sw` e `beq` não usam WB.

## Passo 2: o caminho de dados

O **caminho de dados** é o hardware por onde os dados passam: PC, memória de instruções, banco de registradores, ULA, memória de dados, e os MUX que escolhem os caminhos. A **unidade de controle** olha o campo `op` da instrução e liga os sinais certos: "a ULA soma ou subtrai?", "escreve no registrador?", "lê a memória?".

## Passo 3: monociclo

No **monociclo**, cada instrução faz tudo em **um** ciclo de relógio. Simples, mas o ciclo tem que caber a instrução **mais lenta** (em geral, `lw`, que passa por todas as etapas).

::: pergunta
Suponha: memória 200 ps, banco de registradores 100 ps, ULA 200 ps. Quanto dura um `lw` e um `add`? Qual é o ciclo do monociclo?
::: resposta
- `lw`: busca 200 + registradores 100 + ULA 200 + memória 200 + escrita 100 = 800 ps.
- `add`: 200 + 100 + 200 + 100 = 600 ps (não usa a memória de dados).

O ciclo precisa ser 800 ps, e o `add` desperdiça 200 ps por instrução. É a máquina da lavanderia.
:::

## Passo 4: multiciclo

No **multiciclo**, cada etapa leva **um ciclo curto**, e cada instrução usa só os ciclos de que precisa:

| Instrução | Ciclos |
| --- | --- |
| `lw` | 5 |
| `sw`, `add` (tipo R) | 4 |
| `beq` | 3 |

Vantagens: o ciclo é o da etapa mais lenta (não da instrução mais lenta), e uma mesma ULA e uma mesma memória podem ser reaproveitadas em ciclos diferentes. O controle vira uma **máquina de estados**.

::: pergunta
Com ciclo de 200 ps no multiciclo, quanto dura um `lw`, um `add` e um `beq`?
::: resposta
`lw`: 5·200 = 1.000 ps. `add`: 800 ps. `beq`: 600 ps. Repare que o `lw` ficou **mais lento** que no monociclo (800 ps): há perdas em cada etapa ser forçada a durar um ciclo inteiro. O ganho depende de quantas instruções curtas o programa tem.
:::

::: cuidado
Achar que multiciclo é sempre mais rápido. Não é: ele economiza nas instruções curtas e perde um pouco nas longas. A grande melhoria vem com o **pipeline**, duas páginas adiante.
:::

::: caderno
Desenhe as 5 etapas como 5 caixas em fila, e pinte as que cada instrução usa: `lw`, `sw`, `add`, `beq`.
:::

::: resumo
- Etapas: busca, decodificação, execução, memória, escrita.
- Caminho de dados + unidade de controle.
- Monociclo: 1 ciclo por instrução, do tamanho da mais lenta.
- Multiciclo: um ciclo curto por etapa; cada instrução usa só o que precisa.
:::
