---
titulo: Distribuição normal e Teorema Central do Limite
parte: III. Probabilidade
material: Ficha CE009, itens III (distribuições teóricas) e IV (distribuições amostrais). Bussab e Morettin, cap. 7 e 10
---

::: tente
Jogue um dado: o resultado é "plano", cada número com 1/6. Agora imagine jogar 50 dados e tirar a **média**. Que forma você acha que teria o histograma dessas médias, se repetisse isso milhares de vezes?
:::

## Passo 1: a normal

A **normal** N(μ, σ²) é a curva em forma de sino, simétrica em torno da média μ, com largura dada pelo desvio padrão σ. A regra prática:

| Intervalo | Probabilidade aproximada |
| --- | --- |
| μ ± 1σ | 68% |
| μ ± 2σ | 95% |
| μ ± 3σ | 99,7% |

Para variáveis contínuas, P(X = um valor exato) = 0. Só faz sentido perguntar sobre intervalos: P(a < X < b) é a **área** sob a curva entre a e b.

## Passo 2: padronizar (o escore z)

Toda normal vira a **normal padrão** Z ~ N(0, 1) pela conta

z = (x − μ)/σ

z diz "quantos desvios padrão x está acima da média". Aí se usa a tabela (ou o computador) da N(0, 1).

Valores que aparecem o tempo todo: P(Z < 1,645) ≈ 0,95; P(Z < 1,96) ≈ 0,975; P(−1,96 < Z < 1,96) ≈ 0,95.

::: pergunta
O tempo de resposta de um servidor é normal com μ = 200 ms e σ = 20 ms. Que proporção das respostas leva mais de 240 ms?
::: resposta
z = (240 − 200)/20 = 2. P(Z > 2) ≈ 0,0228, cerca de 2,3%. (Pela regra prática: 95% dentro de ±2σ, sobram 5% nas duas caudas, 2,5% em cada.)
:::

## Passo 3: a média amostral também é uma variável aleatória

Se você sorteia uma amostra de tamanho n e calcula a média X̄, outra amostra daria outra média. X̄ tem uma distribuição, a **distribuição amostral** da média:

- E(X̄) = μ (a média das médias é a média verdadeira);
- desvio padrão de X̄ = σ/√n (o **erro padrão**).

O erro padrão diminui com √n: para cortar o erro pela metade, é preciso **quadruplicar** a amostra.

## Passo 4: o Teorema Central do Limite

Para n grande, **qualquer que seja** a forma da distribuição original (desde que tenha variância finita), X̄ tem distribuição aproximadamente **normal**:

X̄ ≈ N(μ, σ²/n).

É por isso que a normal aparece em todo lugar: muitas medidas são somas ou médias de muitos efeitos pequenos.

::: pergunta
E então, o histograma das médias de 50 dados?
::: resposta
Aproximadamente um sino, centrado em 3,5 (a média de um dado), com desvio padrão σ/√50. O desvio padrão de um dado é √(35/12) ≈ 1,71, então o erro padrão é ≈ 1,71/7,07 ≈ 0,24. Quase todas as médias ficam entre 3,5 ± 3·0,24, isto é, entre cerca de 2,8 e 4,2, embora cada dado sozinho vá de 1 a 6.
:::

::: pergunta
Uma linha de código leva em média 5 ms para executar, com desvio padrão 2 ms (distribuição não normal). Em 100 execuções independentes, qual é a probabilidade de a média passar de 5,4 ms?
::: resposta
Pelo TCL, X̄ ≈ N(5; (2/√100)²) = N(5; 0,2²). z = (5,4 − 5)/0,2 = 2. P(Z > 2) ≈ 2,3%.
:::

::: cuidado
O TCL fala da **média** (ou soma), não dos dados individuais. Os tempos de execução continuam não normais; a média de muitos deles é que fica normal. E "n grande" depende da forma: distribuições muito assimétricas pedem n bem maior que 30.
:::

::: caderno
Desenhe três histogramas: um dado só, a média de 2 dados, a média de 10 dados. Não precisa ser exato: mostre a forma mudando. Escreva embaixo o TCL com suas palavras.
:::

::: resumo
- Normal: sino; 68–95–99,7% em ±1, 2, 3 σ.
- z = (x − μ)/σ padroniza.
- X̄ tem média μ e erro padrão σ/√n.
- TCL: para n grande, X̄ é aproximadamente normal, qualquer que seja a distribuição original.
:::
