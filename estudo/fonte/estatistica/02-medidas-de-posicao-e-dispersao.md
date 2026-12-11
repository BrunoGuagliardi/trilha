---
titulo: Média, mediana, variância e boxplot
parte: I. Estatística descritiva
material: Ficha CE009, item I (tendência central, dispersão, momentos, assimetria e curtose). Bussab e Morettin, cap. 3
---

::: tente
Num grupo de 10 pessoas, 9 ganham R$ 3.000 e uma ganha R$ 300.000. Qual número descreve melhor o salário "típico" do grupo: a média ou o valor do meio? Calcule os dois.
:::

## Passo 1: média, mediana e moda

- **Média** (x̄): soma tudo e divide pela quantidade.
- **Mediana**: o valor do meio, com os dados em ordem. Com quantidade par, a média dos dois do meio.
- **Moda**: o valor mais frequente.

::: pergunta
Média e mediana dos salários do "tente"?
::: resposta
Média: (9·3.000 + 300.000)/10 = 327.000/10 = R$ 32.700. Mediana: em ordem, os dois do meio (5º e 6º) são 3.000, então R$ 3.000. A mediana descreve melhor o "típico". A média é puxada pelo valor extremo.
:::

A média é **sensível a valores extremos**; a mediana é **robusta**. Por isso notícias sobre renda costumam usar a mediana.

## Passo 2: com as notas da página anterior

As 20 notas (5 três vezes, 6 quatro, 7 sete, 8 três, 9 duas, 10 uma):

- Média: (5·3 + 6·4 + 7·7 + 8·3 + 9·2 + 10·1)/20 = 140/20 = **7,0**.
- Mediana: em ordem, a 10ª e a 11ª notas são 7 e 7. Mediana **7**.
- Moda: **7** (aparece 7 vezes).

## Passo 3: dispersão, ou "quanto os dados se espalham"

Duas turmas com média 7: uma tirou só 7, outra tirou metade 4 e metade 10. A média é a mesma; o espalhamento, não.

**Variância amostral**: a média dos quadrados dos desvios em relação à média, dividindo por n − 1:

s² = ∑(xᵢ − x̄)² / (n − 1)

**Desvio padrão**: s = √s². Está na mesma unidade dos dados.

Por que n − 1? Porque, ao usar x̄ (calculada da própria amostra) no lugar da média verdadeira, os desvios ficam um pouco menores do que deveriam. Dividir por n − 1 corrige isso, em média. Algumas calculadoras e livros dividem por n (variância "populacional"). Confira qual o professor usa.

::: pergunta
Calcule s² e s das 20 notas. (Dica: some (nota − 7)² vezes a frequência.)
::: resposta
Desvios ao quadrado vezes frequência: 5 → 4·3 = 12; 6 → 1·4 = 4; 7 → 0; 8 → 1·3 = 3; 9 → 4·2 = 8; 10 → 9·1 = 9. Soma: 36.

s² = 36/19 ≈ 1,89 e s ≈ 1,38.
:::

## Passo 4: quartis e boxplot

- Q1 (1º quartil): deixa 25% dos dados abaixo.
- Q2: a mediana.
- Q3: deixa 75% abaixo.
- **Intervalo interquartil**: IQR = Q3 − Q1. É a largura da "metade do meio".

Um jeito simples: Q1 é a mediana da metade de baixo; Q3, da metade de cima. (Há outras convenções, que dão valores um pouco diferentes; o R, por exemplo, tem nove.)

O **boxplot** desenha uma caixa de Q1 a Q3, um traço na mediana, e "bigodes" até os dados mais extremos que não sejam *outliers*. Um ponto é considerado *outlier* se estiver abaixo de Q1 − 1,5·IQR ou acima de Q3 + 1,5·IQR.

::: pergunta
Para as 20 notas: Q1, Q3, IQR. Há *outliers*?
::: resposta
Metade de baixo (10 menores): 5, 5, 5, 6, 6, 6, 6, 7, 7, 7. Mediana: (6 + 6)/2 = 6. Metade de cima: 7, 7, 7, 7, 8, 8, 8, 9, 9, 10. Mediana: 8.

Q1 = 6, Q3 = 8, IQR = 2. Limites: 6 − 3 = 3 e 8 + 3 = 11. Nenhuma nota fora: sem *outliers*.
:::

## Passo 5: assimetria e curtose, em uma frase cada

- **Assimetria**: se a cauda longa está à direita (média > mediana, como nos salários) ou à esquerda.
- **Curtose**: o quanto a distribuição tem caudas "pesadas" (valores extremos frequentes) comparada com a normal.

A ficha cita os dois junto com "momentos": são médias de potências dos desvios (o 2º momento é a variância, o 3º leva à assimetria, o 4º à curtose).

::: cuidado
Desvio padrão pequeno não quer dizer "dados bons", só "dados parecidos entre si". E média sem medida de dispersão conta metade da história.
:::

::: caderno
Escreva com suas palavras por que a mediana resiste a valores extremos e a média não, usando um exemplo seu (não o dos salários).
:::

::: resumo
- Média: sensível a extremos. Mediana: robusta. Moda: mais frequente.
- s² = ∑(xᵢ − x̄)²/(n − 1); s = √s², na unidade dos dados.
- IQR = Q3 − Q1; *outlier* fora de [Q1 − 1,5·IQR, Q3 + 1,5·IQR].
- Cauda à direita: média > mediana.
:::
