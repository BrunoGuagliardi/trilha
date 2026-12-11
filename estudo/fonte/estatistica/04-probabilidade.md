---
titulo: Probabilidade: regras, condicional e Bayes
parte: III. Probabilidade
material: Ficha CE009, item III (definições e principais teoremas). Bussab e Morettin, cap. 5
---

::: tente
Um teste para uma doença rara (1 em 1.000 pessoas) acerta 99% das vezes, tanto em doentes quanto em saudáveis. Seu teste deu positivo. Qual é a chance de você ter a doença? Chute um número antes de ler.
:::

## Passo 1: o vocabulário

- **Experimento aleatório**: algo cujo resultado não se sabe antes (jogar um dado).
- **Espaço amostral** Ω: todos os resultados possíveis ({1, …, 6}).
- **Evento**: um subconjunto de Ω ("sair par" = {2, 4, 6}).

Se todos os resultados são igualmente prováveis: P(A) = |A|/|Ω|. Aqui a contagem de Discreta ajuda muito.

## Passo 2: as regras básicas

| Regra | Fórmula |
| --- | --- |
| Complemento | P(não A) = 1 − P(A) |
| União | P(A ∪ B) = P(A) + P(B) − P(A ∩ B) |
| Condicional | P(A \| B) = P(A ∩ B)/P(B) |
| Multiplicação | P(A ∩ B) = P(B)·P(A \| B) |
| Independência | A e B independentes ⇔ P(A ∩ B) = P(A)·P(B) |

P(A | B) se lê "probabilidade de A **dado** B": você já sabe que B aconteceu, e o espaço amostral encolhe para B.

::: pergunta
Jogando dois dados, qual é a probabilidade de a soma ser 8? E de a soma ser 8 **dado que** o primeiro dado deu 3?
::: resposta
Há 36 resultados. Soma 8: (2,6), (3,5), (4,4), (5,3), (6,2), 5 resultados. P = 5/36 ≈ 0,139.

Dado que o primeiro deu 3: o espaço encolhe para 6 resultados (3,1)…(3,6), e só (3,5) soma 8. P = 1/6 ≈ 0,167.
:::

::: pergunta
"Pelo menos um 6 em 4 lançamentos de um dado." Qual é a probabilidade? (Use o complemento.)
::: resposta
P(nenhum 6) = (5/6)⁴ = 625/1296 ≈ 0,482. Logo P(pelo menos um) = 1 − 0,482 ≈ 0,518. O complemento quase sempre é o caminho mais curto para "pelo menos um".
:::

## Passo 3: probabilidade total e Bayes

Se B₁, …, Bₖ dividem Ω em casos que não se sobrepõem:

P(A) = ∑ P(Bᵢ)·P(A | Bᵢ) (probabilidade total)

e, invertendo a condicional,

P(Bⱼ | A) = P(Bⱼ)·P(A | Bⱼ) / P(A) (Bayes).

## Passo 4: o teste do "Antes de ler, tente"

Pense em 100.000 pessoas:

| | Doentes (100) | Saudáveis (99.900) |
| --- | --- | --- |
| Teste positivo | 99 | 999 |
| Teste negativo | 1 | 98.901 |

Positivos: 99 + 999 = 1.098. Desses, doentes: 99.

P(doente | positivo) = 99/1.098 ≈ **9%**.

::: pergunta
Por que tão baixo, se o teste "acerta 99%"?
::: resposta
Porque a doença é rara. Os 1% de erro nos 99.900 saudáveis (999 falsos positivos) são muito mais numerosos que os 99 doentes detectados. A probabilidade **antes** do teste (1 em 1.000) pesa muito. Esse erro de ignorar a taxa de base é comum até entre profissionais de saúde.
:::

::: pergunta
Se você fizer um segundo teste, independente, e der positivo de novo, qual é a nova probabilidade? (Use 9% como o novo "antes".)
::: resposta
Com P(doente) = 99/1.098 antes do segundo teste:

P(doente | 2º positivo) = 0,0902·0,99 / (0,0902·0,99 + 0,9098·0,01) ≈ 0,0893/(0,0893 + 0,0091) ≈ 0,908.

Cerca de **91%**. Bayes é isso: cada evidência atualiza a probabilidade anterior.
:::

::: cuidado
Confundir P(A | B) com P(B | A). "99% dos doentes testam positivo" (P(positivo | doente)) é muito diferente de "99% dos positivos estão doentes" (P(doente | positivo)).
:::

::: caderno
Refaça a tabela das 100.000 pessoas com uma doença de 1 em 100 (em vez de 1 em 1.000) e veja como a resposta muda. Escreva em uma frase por quê.
:::

::: resumo
- P(A) = casos favoráveis/casos possíveis, se equiprováveis.
- "Pelo menos um": use o complemento.
- P(A | B) = P(A ∩ B)/P(B).
- Bayes: inverta a condicional pesando pela probabilidade anterior. Pense em frequências (tabela de 100.000).
:::
