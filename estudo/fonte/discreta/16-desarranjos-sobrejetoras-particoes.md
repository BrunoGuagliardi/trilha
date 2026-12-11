---
titulo: Desarranjos, funções sobrejetoras e partições
parte: Parte III. Contagem
material: Notas do Renato Carmo, unidades 35 e 36 (p. 192 a 202), Teoremas 88 a 100. Exercícios: apêndices A.14 e A.15
---

::: tente
4 amigos fazem amigo secreto. Ninguém pode tirar o próprio nome. Das 24 formas de distribuir os papéis, quantas são válidas? Chute antes, depois tente contar.
:::

## Passo 1: pontos fixos e desarranjos

Uma permutação de [n] tem um **ponto fixo** i quando i vai para ele mesmo. Um **desarranjo** é uma permutação sem nenhum ponto fixo: o amigo secreto válido.

Vamos contar os **ruins** (com algum ponto fixo) por inclusão/exclusão. Seja Aᵢ = "i é ponto fixo".

- |Aᵢ| = (n − 1)!: i está fixo, os outros se permutam à vontade.
- |Aᵢ ∩ Aⱼ| = (n − 2)!, e assim por diante: fixar k elementos deixa (n − k)! (Teorema 88).
- Há C(n, k) maneiras de escolher quais k fixar.

Juntando, o número de desarranjos é

D(n) = n! − C(n,1)(n−1)! + C(n,2)(n−2)! − … = n!·(1 − 1/1! + 1/2! − 1/3! + … ± 1/n!).

## Passo 2: o amigo secreto

D(4) = 24·(1 − 1 + 1/2 − 1/6 + 1/24) = 24·(9/24) = **9**.

::: pergunta
Calcule D(3) pela fórmula e confira listando as permutações de {1, 2, 3}.
::: resposta
D(3) = 6·(1 − 1 + 1/2 − 1/6) = 6·(1/3) = 2. As permutações sem ponto fixo são (2, 3, 1) e (3, 1, 2): 1→2, 2→3, 3→1 e 1→3, 2→1, 3→2.
:::

## Passo 3: o famoso 1/e

A soma 1 − 1/1! + 1/2! − 1/3! + … converge para 1/e ≈ 0,3679. Então D(n) ≈ n!/e (Teorema 90): para n grande, cerca de **36,8%** das permutações são desarranjos, quase independente de n.

::: pergunta
Num amigo secreto de 20 pessoas sorteado ao acaso, qual é a chance aproximada de alguém tirar o próprio nome?
::: resposta
1 − 1/e ≈ 63,2%. Ou seja, em mais da metade dos sorteios alguém precisa sortear de novo.
:::

## Passo 4: funções sobrejetoras

Uma função de A em B é **sobrejetora** quando todo elemento de B é atingido. Exemplo: distribuir m tarefas diferentes entre n pessoas, e **toda** pessoa recebe pelo menos uma.

Conte por inclusão/exclusão, agora com Aⱼ = "a pessoa j ficou sem tarefa":

- Total de funções: nᵐ.
- Funções que evitam um conjunto fixo de j pessoas: (n − j)ᵐ.

Sobrejetoras: ∑ⱼ₌₀ⁿ (−1)ʲ·C(n, j)·(n − j)ᵐ (Teorema 94, escrito de outro jeito).

::: pergunta
De quantas formas 4 tarefas diferentes podem ser distribuídas entre 2 pessoas, cada uma com pelo menos uma?
::: resposta
2⁴ − C(2,1)·1⁴ + C(2,2)·0⁴ = 16 − 2 + 0 = 14. Faz sentido: de todas as 16 distribuições, só "tudo para a primeira" e "tudo para a segunda" são ruins.
:::

## Passo 5: partições e números de Stirling

E se as pessoas fossem **idênticas** (só importa quem fica junto com quem)? Isso é dividir um conjunto de m elementos em n **blocos** não vazios, sem ordem entre os blocos: uma **n-partição**.

Cada partição em n blocos corresponde a n! funções sobrejetoras (as formas de dar nomes aos blocos). Logo

número de n-partições = (sobrejetoras)/n!.

Esse número é o **número de Stirling do segundo tipo**.

::: pergunta
De quantas formas dividir 4 pessoas em 2 grupos não vazios, sem nome nos grupos?
::: resposta
14/2! = 7. Conferindo: grupos de tamanho 1 e 3 (4 formas: quem fica sozinho) e de tamanho 2 e 2 (3 formas: com quem a pessoa 1 fica). 4 + 3 = 7.
:::

::: cuidado
Perguntar "as caixas (pessoas, urnas) são distintas?" e "os objetos são distintos?" antes de qualquer conta. As quatro combinações levam a fórmulas diferentes: funções (objetos e caixas distintos), composições (objetos iguais, caixas distintas), partições (objetos distintos, caixas iguais), e partições de inteiros (tudo igual), esta última sem fórmula fechada simples.
:::

::: caderno
Faça a tabela 2 × 2 "objetos distintos? / caixas distintas?" e escreva em cada casa o nome do que se conta e a página onde viu. É o mapa de toda a Parte III.
:::

::: resumo
- Desarranjo = permutação sem ponto fixo. D(n) = n!∑(−1)ᵏ/k! ≈ n!/e.
- Sobrejetoras de m em n: ∑ⱼ (−1)ʲC(n,j)(n−j)ᵐ.
- n-partições de um conjunto de m elementos = sobrejetoras/n! (Stirling do 2º tipo).
- Antes de contar: os objetos são distintos? as caixas são distintas?
:::
