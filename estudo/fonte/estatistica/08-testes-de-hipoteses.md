---
titulo: Testes de hipóteses
parte: V. Testes de hipóteses
material: Ficha CE009, item V (testes para média, proporção e variância). Bussab e Morettin, cap. 12
---

::: tente
Um amigo diz que a moeda dele é honesta. Você joga 100 vezes e sai 60 caras. Você acredita nele? E se tivessem saído 52? Onde você poria o limite entre "azar" e "moeda viciada"?
:::

## Passo 1: a lógica é a de um julgamento

1. **Hipótese nula H₀**: a posição "inocente até prova em contrário" (a moeda é honesta: p = 0,5).
2. **Hipótese alternativa H₁**: o que você quer mostrar (p ≠ 0,5).
3. Suponha H₀ verdadeira e pergunte: **quão estranho** seria ver um resultado como o meu, ou mais extremo?
4. Se for muito estranho, rejeite H₀. Se não, **não rejeite** (o que é diferente de provar H₀).

Essa "estranheza" é o **valor-p**: a probabilidade, supondo H₀, de um resultado pelo menos tão extremo quanto o observado.

## Passo 2: a moeda

Sob H₀, p̂ é aproximadamente normal com média 0,5 e erro padrão √(0,5·0,5/100) = 0,05.

60 caras: z = (0,60 − 0,50)/0,05 = 2.

Como H₁ é "p ≠ 0,5" (bilateral), conta-se a estranheza dos dois lados: valor-p = P(|Z| ≥ 2) ≈ 0,0455.

Com nível de significância α = 5%: valor-p < 0,05, **rejeita-se** H₀. Com α = 1%, não se rejeita.

::: pergunta
E com 52 caras?
::: resposta
z = (0,52 − 0,50)/0,05 = 0,4. Valor-p = P(|Z| ≥ 0,4) ≈ 0,69. Nada estranho: não há evidência contra a moeda ser honesta.
:::

## Passo 3: teste para a média

Um fabricante diz que a bateria dura 10 horas. Você testa 36 baterias: média 9,6 h, desvio padrão 1,2 h. A bateria dura menos que o anunciado?

- H₀: μ = 10. H₁: μ < 10 (**unilateral**: só interessa se dura menos).
- Erro padrão: 1,2/√36 = 0,2.
- z = (9,6 − 10)/0,2 = −2.
- Valor-p = P(Z ≤ −2) ≈ 0,023.

A 5%, rejeita-se H₀: há evidência de que a bateria dura menos que 10 h.

(Com amostras pequenas e σ desconhecido, use t de Student em vez de z, como nos intervalos.)

::: pergunta
Se o teste fosse bilateral (H₁: μ ≠ 10), qual seria o valor-p? A conclusão a 5% mudaria?
::: resposta
O dobro: ≈ 0,046. Ainda abaixo de 0,05, então também se rejeitaria, mas por pouco. Decida se o teste é uni ou bilateral **antes** de olhar os dados.
:::

## Passo 4: os dois erros

| | H₀ é verdadeira | H₀ é falsa |
| --- | --- | --- |
| Rejeito H₀ | **erro tipo I** (probabilidade α) | acerto |
| Não rejeito H₀ | acerto | **erro tipo II** (probabilidade β) |

O **poder** do teste é 1 − β: a chance de detectar um efeito que existe. Amostras maiores aumentam o poder.

::: pergunta
No julgamento, o que é o erro tipo I? E o tipo II?
::: resposta
Tipo I: condenar um inocente (rejeitar H₀ verdadeira). Tipo II: absolver um culpado (não rejeitar H₀ falsa). Diminuir um, sem aumentar a amostra, em geral aumenta o outro.
:::

## Passo 5: e para a variância?

Para testar se a variância é um certo valor σ₀² (por exemplo, se um processo ficou mais irregular), usa-se a estatística (n − 1)s²/σ₀², que sob H₀ segue a distribuição **qui-quadrado** com n − 1 graus de liberdade, supondo dados normais. A lógica (H₀, estatística, valor-p) é a mesma.

::: cuidado
"Não rejeitar H₀" não prova H₀. Com 52 caras, a moeda **pode** ser levemente viciada; o teste só diz que esses dados não bastam para mostrar isso. E valor-p não é "a probabilidade de H₀ ser verdadeira".
:::

::: caderno
Escreva o roteiro de um teste (H₀, H₁, estatística, valor-p, decisão) com suas palavras e um exemplo seu, de qualquer área.
:::

::: resumo
- H₀ é a posição padrão; o valor-p mede quão estranhos os dados seriam sob H₀.
- Valor-p < α: rejeita H₀. Senão, não rejeita (não é provar H₀).
- z = (estimativa − valor de H₀)/erro padrão.
- Tipo I: rejeitar H₀ verdadeira (α). Tipo II: manter H₀ falsa (β). Poder = 1 − β.
:::
