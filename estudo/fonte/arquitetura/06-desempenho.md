---
titulo: Avaliação de desempenho e lei de Amdahl
parte: O processador
material: Ficha CI1212, item "avaliação de desempenho". Patterson e Hennessy, Organização e Projeto de Computadores, seções 1.6 a 1.10
---

::: tente
Um processador A roda a 4 GHz; um B, a 3 GHz. Dá para dizer qual executa seu programa mais rápido? Que mais você precisaria saber?
:::

## Passo 1: a equação de desempenho

Tempo de CPU = (número de instruções) × (ciclos por instrução, CPI) × (tempo de um ciclo)

ou, como tempo de ciclo = 1/frequência,

Tempo = instruções × CPI / frequência.

| Fator | Depende de |
| --- | --- |
| Número de instruções | algoritmo, linguagem, compilador, conjunto de instruções |
| CPI | organização do processador (pipeline, cache…) e mistura de instruções |
| Frequência | tecnologia e organização |

::: pergunta
E então, A ou B?
::: resposta
Não dá para saber só pela frequência. Se B tiver CPI bem menor, ou executar menos instruções para o mesmo programa (outro conjunto de instruções ou compilador), B pode ganhar. Por exemplo: A com CPI 2, B com CPI 1,2, mesmo número de instruções: A leva 2/4 = 0,5 ns por instrução, B leva 1,2/3 = 0,4 ns. B é mais rápido.
:::

## Passo 2: CPI médio

Cada classe de instrução tem seu CPI. O CPI médio pondera pela frequência de cada classe:

| Classe | CPI | Fração do programa |
| --- | --- | --- |
| ULA | 1 | 50% |
| Load/store | 2 | 30% |
| Desvio | 3 | 20% |

CPI médio = 1·0,5 + 2·0,3 + 3·0,2 = 0,5 + 0,6 + 0,6 = **1,7**.

::: pergunta
Esse programa tem 10⁹ instruções e roda a 2 GHz. Quanto tempo leva?
::: resposta
10⁹ × 1,7 / (2 × 10⁹) = 0,85 s.
:::

## Passo 3: "desempenho" e "X vezes mais rápido"

Desempenho = 1/tempo. "A é n vezes mais rápido que B" quer dizer tempo_B / tempo_A = n.

## Passo 4: lei de Amdahl

Você acelera **só uma parte** do programa. O ganho total é limitado pela parte que **não** foi acelerada:

Tempo novo = (tempo afetado)/(fator de melhoria) + (tempo não afetado).

::: pergunta
Um programa leva 100 s, dos quais 80 s em multiplicações. Quanto mais rápida precisa ficar a multiplicação para o programa rodar 4 vezes mais rápido (25 s)? E 5 vezes (20 s)?
::: resposta
4 vezes: 25 = 80/n + 20, então 80/n = 5, n = 16. A multiplicação precisa ficar 16 vezes mais rápida.

5 vezes: 20 = 80/n + 20, então 80/n = 0: impossível. Mesmo com multiplicação instantânea, sobram os 20 s do resto. O ganho máximo é 100/20 = 5 vezes, e nunca é alcançado.
:::

A forma geral, com fração f acelerada por um fator s:

ganho = 1 / ((1 − f) + f/s), e o máximo (s → ∞) é 1/(1 − f).

É a mesma conta que limita o ganho de usar muitos núcleos: a parte sequencial do programa vira o gargalo.

::: cuidado
Usar MIPS (milhões de instruções por segundo) para comparar processadores diferentes. Um processador pode executar mais instruções por segundo e ainda assim terminar o programa depois, se precisar de muito mais instruções. A única medida confiável é o **tempo** de execução de programas reais.
:::

::: caderno
Escreva a lei de Amdahl com um exemplo da sua vida (você ficou muito rápido em uma parte de uma tarefa, mas o tempo total quase não mudou).
:::

::: resumo
- Tempo = instruções × CPI / frequência. Frequência sozinha não decide.
- CPI médio = soma de CPI × fração de cada classe.
- Amdahl: ganho = 1/((1 − f) + f/s), máximo 1/(1 − f).
- Compare pelo tempo de programas reais.
:::
