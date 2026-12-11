---
titulo: Tipos de variáveis e tabelas de frequência
parte: I. Estatística descritiva
material: Ficha CE009, item I. Bussab e Morettin, Estatística Básica, cap. 1 e 2
---

::: tente
Numa pesquisa com a turma, você anota: curso, idade, número de irmãos, altura, e "quanto gosta de C" (nada, pouco, médio, muito). Separe essas cinco em dois grupos. Que critério você usou?
:::

## Passo 1: qualitativa ou quantitativa

| Tipo | O que é | Subtipo | Exemplo |
| --- | --- | --- | --- |
| Qualitativa | uma categoria | **nominal**: sem ordem | curso, cor dos olhos |
| | | **ordinal**: com ordem | "quanto gosta de C", escolaridade |
| Quantitativa | um número que mede ou conta | **discreta**: contagem | número de irmãos |
| | | **contínua**: medida | altura, tempo de execução |

::: pergunta
Classifique as cinco variáveis do "Antes de ler, tente".
::: resposta
Curso: qualitativa nominal. Idade: quantitativa (discreta se medida em anos completos; contínua em tese). Número de irmãos: quantitativa discreta. Altura: quantitativa contínua. "Quanto gosta de C": qualitativa ordinal.
:::

::: cuidado
Código numérico não faz a variável ser quantitativa. O CEP e a matrícula são números, mas tirar a média de matrículas não faz sentido: são nominais.
:::

## Passo 2: a tabela de frequências

Notas de 20 alunos numa prova (0 a 10, inteiras):

5, 7, 7, 8, 6, 7, 9, 5, 6, 7, 8, 10, 7, 6, 8, 7, 9, 6, 5, 7

| Nota | Frequência (nᵢ) | Frequência relativa (fᵢ) | Acumulada (Fᵢ) |
| --- | --- | --- | --- |
| 5 | 3 | 0,15 | 0,15 |
| 6 | 4 | 0,20 | 0,35 |
| 7 | 7 | 0,35 | 0,70 |
| 8 | 3 | 0,15 | 0,85 |
| 9 | 2 | 0,10 | 0,95 |
| 10 | 1 | 0,05 | 1,00 |
| Total | 20 | 1,00 | |

- nᵢ: quantas vezes o valor aparece.
- fᵢ = nᵢ/n: a proporção.
- Fᵢ: a soma das fᵢ até ali ("proporção de notas até este valor").

::: pergunta
Que proporção de alunos tirou 7 ou menos? E mais de 8?
::: resposta
7 ou menos: F = 0,70 (70%). Mais de 8: notas 9 e 10, 0,10 + 0,05 = 0,15 (15%), ou 1 − 0,85.
:::

## Passo 3: variável contínua, em classes

Para altura ou tempo, quase não há valores repetidos. Agrupe em **classes** (intervalos), como 1,60 ⊢ 1,70 (inclui 1,60, exclui 1,70). Aí o gráfico é o **histograma**: barras encostadas, uma por classe.

Regras práticas: entre 5 e 15 classes, todas da mesma largura, sem buracos nem sobreposição.

## Passo 4: que gráfico usar

| Variável | Gráfico |
| --- | --- |
| Qualitativa | barras (ou setores, se forem poucas categorias) |
| Quantitativa discreta | barras (uma por valor) |
| Quantitativa contínua | histograma; *boxplot* (próxima página) |
| Duas quantitativas juntas | dispersão (pontos x, y), assunto de correlação |

::: cuidado
Eixo vertical que não começa no zero, num gráfico de barras, faz diferenças pequenas parecerem enormes. É um dos truques mais comuns em gráficos de notícia.
:::

::: caderno
Escolha algo que você mede no seu dia (horas de sono, minutos no celular) durante uma semana e monte a tabela com nᵢ, fᵢ e Fᵢ. Classifique a variável.
:::

::: resumo
- Qualitativa (nominal, ordinal) ou quantitativa (discreta, contínua).
- nᵢ conta, fᵢ = nᵢ/n é proporção, Fᵢ acumula.
- Contínua: agrupe em classes e use histograma.
:::
