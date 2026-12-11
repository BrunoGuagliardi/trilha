---
titulo: Hierarquia de memória e cache
parte: Memória e E/S
material: Ficha CI1212, itens "memórias", "arquiteturas PC" e "memória cache". Patterson e Hennessy, Organização e Projeto de Computadores, seções 5.1 a 5.4
---

::: tente
Na biblioteca, você pega um livro da estante e senta. Você tende a consultar o mesmo livro de novo logo depois? E os livros da mesma prateleira? Como isso poderia ajudar um computador?
:::

## Passo 1: memória rápida é pequena e cara

| Nível | Tamanho típico | Tempo de acesso típico |
| --- | --- | --- |
| Registradores | centenas de bytes | < 1 ns |
| Cache L1 | dezenas de KB | ~1 ns |
| Cache L2/L3 | centenas de KB a dezenas de MB | ~3 a 30 ns |
| Memória principal (DRAM) | GB | ~50 a 100 ns |
| SSD | centenas de GB a TB | dezenas de µs |
| Disco magnético | TB | ~5 a 10 ms |

(Ordens de grandeza; variam muito entre máquinas.)

A ideia da hierarquia: guardar perto do processador **o que provavelmente vai ser usado logo**, e dar a impressão de uma memória grande como a de baixo e rápida como a de cima.

## Passo 2: localidade

Funciona porque programas têm **localidade**:

- **Temporal**: o que foi usado agora tende a ser usado de novo logo (variáveis de um laço).
- **Espacial**: o que está perto do que foi usado tende a ser usado logo (o próximo elemento do vetor).

Por isso a cache traz **blocos** (linhas) inteiros, não um byte só.

::: pergunta
Em C, uma matriz é guardada linha por linha. Qual destes laços é mais rápido para uma matriz grande, e por quê?

```c
for (i = 0; i < N; i++) for (j = 0; j < N; j++) soma += m[i][j];   /* A */
for (j = 0; j < N; j++) for (i = 0; i < N; i++) soma += m[i][j];   /* B */
```
::: resposta
O **A**. Ele percorre a memória em sequência, e cada bloco trazido para a cache é usado inteiro (localidade espacial). O B pula de linha em linha, e cada acesso pode cair num bloco diferente. Em matrizes grandes, a diferença pode ser de várias vezes.
:::

## Passo 3: como a cache acha um dado

Na cache **mapeada diretamente**, cada bloco de memória só pode ir para **um** lugar. O endereço se divide em:

| Tag | Índice | Deslocamento |
| --- | --- | --- |
| "qual dos blocos que disputam este lugar?" | "qual linha da cache?" | "qual byte dentro do bloco?" |

Exemplo: endereços de 32 bits, cache de 64 KB, blocos de 16 bytes.

- Deslocamento: 16 = 2⁴ → **4 bits**.
- Número de linhas: 64 KB / 16 B = 4.096 = 2¹² → índice de **12 bits**.
- Tag: 32 − 12 − 4 = **16 bits**.

Cada linha guarda também um **bit de validade**. Acesso: usa o índice para escolher a linha; se o bit de validade está ligado e a tag bate, é um **acerto** (*hit*). Senão, **falta** (*miss*): busca o bloco na memória.

::: pergunta
Mesma máquina, mas cache de 32 KB com blocos de 64 bytes. Quantos bits para deslocamento, índice e tag?
::: resposta
Deslocamento: 64 = 2⁶ → 6 bits. Linhas: 32 KB / 64 B = 512 = 2⁹ → 9 bits. Tag: 32 − 9 − 6 = 17 bits.
:::

## Passo 4: associatividade

Na mapeada diretamente, dois blocos que caem no mesmo índice ficam se expulsando, mesmo com a cache quase vazia. Soluções:

- **Associativa por conjunto de n vias**: cada bloco pode ir para qualquer uma de n linhas de um conjunto. Menos conflitos, mas é preciso comparar n tags.
- **Totalmente associativa**: qualquer bloco em qualquer linha.

Quando o conjunto está cheio, alguém sai. Política comum: **LRU** (sai o usado há mais tempo).

## Passo 5: o tempo médio de acesso

AMAT = tempo de acerto + taxa de falta × penalidade de falta

::: pergunta
Acerto em 1 ns, taxa de falta 5%, penalidade 100 ns. Qual é o AMAT? E se a taxa de falta cair para 2%?
::: resposta
1 + 0,05·100 = 6 ns. Com 2%: 1 + 0,02·100 = 3 ns. Reduzir a taxa de falta de 5% para 2% **dobra** a velocidade média da memória.
:::

## Passo 6: escrita

- ***Write-through***: escreve na cache e na memória ao mesmo tempo. Simples, mas muito tráfego (usa-se um *buffer* de escrita).
- ***Write-back***: escreve só na cache e marca o bloco como "sujo"; só grava na memória quando o bloco sai.

::: cuidado
Esquecer que o deslocamento conta **bytes**. Com blocos de 4 palavras de 4 bytes, o bloco tem 16 bytes e o deslocamento tem 4 bits, não 2.
:::

::: caderno
Desenhe um endereço de 32 bits dividido em tag, índice e deslocamento para o exemplo da página, e escreva ao lado de cada parte a pergunta que ela responde.
:::

::: resumo
- Hierarquia: pequeno e rápido perto, grande e lento longe.
- Localidade temporal e espacial; a cache traz blocos.
- Endereço = tag | índice | deslocamento.
- Associatividade reduz conflitos; LRU escolhe quem sai.
- AMAT = acerto + taxa de falta × penalidade.
:::
