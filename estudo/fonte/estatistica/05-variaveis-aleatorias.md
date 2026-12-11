---
titulo: Variáveis aleatórias, binomial e Poisson
parte: III. Probabilidade
material: Ficha CE009, item III (funções de probabilidade e distribuição acumulada, esperança, variância, principais distribuições). Bussab e Morettin, cap. 6
---

::: tente
Um jogo: você paga R$ 2, joga um dado e ganha R$ 6 se sair 6. Vale a pena jogar muitas vezes? Calcule quanto você ganha ou perde, em média, por rodada.
:::

## Passo 1: variável aleatória é um número que sai de um sorteio

Uma **variável aleatória** X associa um número a cada resultado. "Número de caras em 3 moedas" é uma VA que vale 0, 1, 2 ou 3.

A **função de probabilidade** diz P(X = x) para cada valor:

| x | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| P(X = x) | 1/8 | 3/8 | 3/8 | 1/8 |

A **função de distribuição acumulada** é F(x) = P(X ≤ x). Aqui, F(1) = 1/8 + 3/8 = 1/2.

## Passo 2: esperança, a média de longo prazo

E(X) = ∑ x·P(X = x).

Moedas: E(X) = 0·1/8 + 1·3/8 + 2·3/8 + 3·1/8 = 12/8 = 1,5.

::: pergunta
E o jogo do dado?
::: resposta
Seu lucro numa rodada é +4 (ganhou 6, pagou 2) com probabilidade 1/6, e −2 com probabilidade 5/6.

E(lucro) = 4·(1/6) − 2·(5/6) = 4/6 − 10/6 = −1. Você perde, em média, R$ 1 por rodada. Não vale a pena: depois de 100 rodadas, espera-se ter perdido cerca de R$ 100.
:::

## Passo 3: variância de uma VA

Var(X) = E[(X − E(X))²] = E(X²) − [E(X)]².

Moedas: E(X²) = 0·1/8 + 1·3/8 + 4·3/8 + 9·1/8 = 24/8 = 3. Var(X) = 3 − 1,5² = 0,75.

Regras úteis: E(aX + b) = a·E(X) + b, Var(aX + b) = a²·Var(X). E, se X e Y são **independentes**, Var(X + Y) = Var(X) + Var(Y).

## Passo 4: a binomial

Repita n vezes, de forma independente, uma tentativa com probabilidade p de "sucesso". X = número de sucessos. Então X ~ Binomial(n, p):

P(X = k) = C(n, k)·pᵏ·(1 − p)ⁿ⁻ᵏ

E(X) = np e Var(X) = np(1 − p).

De onde vem? Cada sequência específica com k sucessos tem probabilidade pᵏ(1 − p)ⁿ⁻ᵏ, e há C(n, k) maneiras de escolher **quais** tentativas são os sucessos (Discreta, coeficientes binomiais).

::: pergunta
Uma prova tem 10 questões de V ou F, e você chuta todas. Qual é a probabilidade de acertar exatamente 7? E a média de acertos?
::: resposta
X ~ Binomial(10; 0,5). P(X = 7) = C(10, 7)·0,5¹⁰ = 120/1024 ≈ 0,117. Média: 10·0,5 = 5 acertos.
:::

::: pergunta
Um servidor falha num dia com probabilidade 0,02, independente dos outros dias. Em 30 dias, qual é a probabilidade de não haver nenhuma falha?
::: resposta
P(X = 0) = 0,98³⁰ ≈ 0,545. Cerca de 55%. (Ou seja, 45% de chance de pelo menos uma falha no mês.)
:::

## Passo 5: a Poisson

Conta **eventos raros num intervalo** (de tempo, de espaço): requisições por segundo, erros por página. Se em média acontecem λ eventos por intervalo:

P(X = k) = e^(−λ)·λᵏ/k!, com E(X) = Var(X) = λ.

Ela também aproxima a binomial quando n é grande e p é pequeno, com λ = np.

::: pergunta
Um site recebe em média 3 pedidos de suporte por hora. Qual é a probabilidade de uma hora sem nenhum pedido?
::: resposta
P(X = 0) = e⁻³ ≈ 0,0498. Cerca de 5%.
:::

::: cuidado
Usar binomial quando as tentativas não são independentes ou p muda. Tirar cartas de um baralho **sem** devolver não é binomial (é hipergeométrica): a probabilidade muda a cada carta.
:::

::: caderno
Invente um jogo de azar e calcule o valor esperado do lucro. Ajuste o prêmio para o jogo ficar "justo" (esperança zero).
:::

::: resumo
- VA = número que sai de um sorteio. P(X = x) e F(x) = P(X ≤ x).
- E(X) = ∑xP(X = x). Var(X) = E(X²) − E(X)².
- Binomial(n, p): C(n,k)pᵏ(1−p)ⁿ⁻ᵏ; média np; variância np(1−p).
- Poisson(λ): eventos raros; média = variância = λ.
:::
