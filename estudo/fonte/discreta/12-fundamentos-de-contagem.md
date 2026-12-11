---
titulo: Fundamentos de contagem: bijeção, soma e produto
parte: Parte III. Contagem
material: Notas do Renato Carmo, unidades 27 e 28 (p. 133 a 142), Teoremas 44 a 56. Exercícios: apêndices A.7 e A.8
---

::: tente
Quantos divisores positivos tem 72? Tente achar um jeito de contar sem listar todos.
:::

## Passo 1: contar é fazer bijeção

Contar um conjunto A é achar uma **bijeção** (correspondência um-para-um, sem sobrar nem repetir) entre A e [n] = {1, …, n}. Aí |A| = n.

A ideia mais útil da Parte III inteira: para contar algo difícil, ache uma bijeção com algo **fácil** de contar.

Exemplo: quantos subconjuntos tem {a, b, c}? Cada subconjunto corresponde a uma sequência de 3 bits (a está? b está? c está?): {a, c} ↔ 101. Há 2³ = 8 sequências, logo 8 subconjuntos.

## Passo 2: princípio da soma

Se A e B são **disjuntos** (não têm elemento em comum), |A ∪ B| = |A| + |B| (Teorema 47).

"Ou isto ou aquilo, sem sobreposição: some."

Se **não** são disjuntos: |A ∪ B| = |A| + |B| − |A ∩ B|. (Os do meio foram contados duas vezes.)

::: pergunta
Quantos números de 1 a 100 são múltiplos de 2 ou de 3?
::: resposta
Múltiplos de 2: ⌊100/2⌋ = 50. De 3: ⌊100/3⌋ = 33. De ambos (múltiplos de 6): ⌊100/6⌋ = 16. Total: 50 + 33 − 16 = 67.
:::

## Passo 3: princípio do produto

|A × B| = |A|·|B| (Teorema 54). O produto cartesiano A × B é o conjunto dos pares (a, b).

"Escolha uma coisa **e depois** outra, independentes: multiplique."

Exemplo: 3 camisas e 4 calças dão 3·4 = 12 combinações.

::: pergunta
E os divisores de 72, do "Antes de ler, tente"?
::: resposta
72 = 2³·3². Todo divisor é 2ᵃ·3ᵇ com a ∈ {0, 1, 2, 3} e b ∈ {0, 1, 2}. Escolher a (4 opções) e b (3 opções): 4·3 = 12 divisores. Em geral, se n = p₁^e₁·…·pₖ^eₖ, o número de divisores é (e₁+1)·…·(eₖ+1) (Teorema 56).
:::

## Passo 4: casa dos pombos

Se você põe mais de n pombos em n casas, alguma casa fica com **pelo menos dois**. Versão geral: com m pombos em n casas, alguma casa tem pelo menos ⌈m/n⌉.

Parece óbvio, mas resolve problemas que parecem difíceis.

::: pergunta
Numa turma de 40 alunos, é garantido que pelo menos quantos fazem aniversário no mesmo mês?
::: resposta
⌈40/12⌉ = 4. Se cada mês tivesse no máximo 3, seriam no máximo 36 alunos.
:::

::: pergunta
Prove que, escolhendo 6 números quaisquer de [1..10], dois deles somam 11.
::: resposta
Faça 5 "casas": {1,10}, {2,9}, {3,8}, {4,7}, {5,6}. Cada número está em exatamente uma casa, e cada casa soma 11. Com 6 números em 5 casas, alguma casa recebe dois: esses dois somam 11.
:::

::: cuidado
Usar o produto quando as escolhas **não** são independentes ou quando a ordem não importa. "Escolher 2 pessoas de 5" não é 5·4 = 20: isso conta (Ana, Bia) e (Bia, Ana) como diferentes. O certo é 20/2 = 10. Isso é coeficiente binomial, duas páginas adiante.
:::

::: caderno
Escreva com suas palavras quando somar e quando multiplicar, com um exemplo seu de cada (roupas, cardápio, senhas…).
:::

::: resumo
- Contar = achar bijeção com algo conhecido.
- Disjuntos: soma. Com sobreposição: soma e tira a interseção.
- Escolhas independentes em sequência: produto.
- Casa dos pombos: m pombos em n casas ⇒ alguma com ≥ ⌈m/n⌉.
:::
