---
titulo: Superescalar, alto desempenho e energia
parte: O processador
material: Ficha CI1212, itens "pipeline superescalar e outras técnicas avançadas" e "consumo de energia". Patterson e Hennessy, Organização e Projeto de Computadores, seções 1.7, 4.10 e cap. 6
---

::: tente
O pipeline termina no máximo uma instrução por ciclo. Que ideia você teria para terminar **duas** por ciclo?
:::

## Passo 1: emitir várias instruções por ciclo

Se o pipeline é uma linha de montagem, um processador **superescalar** tem **várias linhas lado a lado**: busca, decodifica e executa 2, 4 ou mais instruções por ciclo. O CPI pode ficar **abaixo de 1** (por isso às vezes se usa IPC, instruções por ciclo, o inverso).

O problema: as instruções precisam ser **independentes** para rodar juntas. Quem encontra as independentes?

| Abordagem | Quem decide | Exemplo |
| --- | --- | --- |
| Estática (VLIW) | o **compilador** agrupa instruções independentes | DSPs, Itanium |
| Dinâmica | o **hardware** decide enquanto executa | quase todos os processadores de PC e celular |

## Passo 2: execução fora de ordem

O hardware dinâmico olha uma "janela" de instruções à frente, executa as que já têm os operandos prontos, **fora da ordem** do programa, e depois confirma os resultados **na ordem** original (para as exceções continuarem precisas).

```
lw  $t0, 0($s0)     # demora (talvez falte na cache)
add $t1, $t0, $t2   # espera o lw
sub $t3, $s1, $s2   # independente: pode executar antes do add
```

Junto vêm a **renomeação de registradores** (para eliminar dependências falsas, quando duas instruções só "disputam" o mesmo nome de registrador) e a **especulação** (executar depois de um desvio previsto antes de saber se a previsão acertou).

::: pergunta
No trecho acima, qual instrução um processador fora de ordem poderia executar enquanto o `lw` espera a memória?
::: resposta
O `sub`, que não depende nem do `lw` nem do `add`. O `add` precisa esperar o `$t0`.
:::

## Passo 3: o muro da energia

Por décadas, a frequência subiu. Por volta de 2004, parou de subir rápido. O motivo é a **potência**:

potência dinâmica ≈ carga capacitiva × tensão² × frequência

Subir a frequência aumenta a potência, e o calor fica impossível de dissipar num chip. Baixar a tensão ajudou por muito tempo (por causa do quadrado), mas a tensão parou de cair por limites físicos.

A saída da indústria: em vez de um núcleo mais rápido, **vários núcleos** mais lentos no mesmo chip (*multicore*). Mas aí o programa precisa ser **paralelo** para aproveitar, e a lei de Amdahl limita o ganho.

::: pergunta
Se você reduz a tensão em 15% e a frequência em 15%, quanto cai a potência dinâmica (com a mesma carga)?
::: resposta
Nova potência = 0,85² × 0,85 ≈ 0,614 da original: queda de cerca de **39%**. O desempenho de um núcleo cai 15%, mas dá para colocar mais núcleos com a mesma potência total.
:::

::: pergunta
Um programa tem 90% paralelizável. Qual é o ganho máximo com 8 núcleos? E com infinitos?
::: resposta
Amdahl: 1/(0,1 + 0,9/8) = 1/(0,1 + 0,1125) = 1/0,2125 ≈ 4,7 vezes. Com infinitos: 1/0,1 = 10 vezes.
:::

::: cuidado
"Mais núcleos = mais rápido" vale para programas paralelos. Um programa sequencial roda num núcleo só, e os outros ficam parados.
:::

::: caderno
Escreva em 3 frases a história "frequência subiu → bateu no muro da energia → vieram os vários núcleos → Amdahl limita", com suas palavras.
:::

::: resumo
- Superescalar: várias instruções por ciclo (CPI < 1), se forem independentes.
- Estático (compilador) ou dinâmico (hardware, fora de ordem, renomeação, especulação).
- Potência ≈ C·V²·f: a frequência parou de subir por calor.
- *Multicore* depende de paralelismo; Amdahl limita.
:::
