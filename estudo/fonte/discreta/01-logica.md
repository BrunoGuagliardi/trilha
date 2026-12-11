---
titulo: Lógica: proposições, implicação e quantificadores
parte: Parte I. Indução
material: Notas do Renato Carmo, unidades 1 e 2 (p. 3 a 7). Exercícios: apêndice A.1
---

::: tente
"Se chover, eu levo guarda-chuva." Não choveu e eu levei guarda-chuva. Eu menti? Responda antes de ler.
:::

## Passo 1: proposição é uma frase que é verdadeira ou falsa

- "7 é primo" é uma proposição (verdadeira).
- "2 + 2 = 5" é uma proposição (falsa).
- "Feche a porta" não é: não faz sentido perguntar se é verdade.

Proposições se combinam com **conectivos**:

| Conectivo | Símbolo | É verdadeira quando |
| --- | --- | --- |
| não A | ¬A | A é falsa |
| A e B | A ∧ B | as duas são verdadeiras |
| A ou B | A ∨ B | pelo menos uma é verdadeira |
| se A então B | A ⇒ B | **só é falsa** quando A é verdadeira e B é falsa |
| A se e somente se B | A ⇔ B | A e B têm o mesmo valor |

## Passo 2: a implicação, que confunde todo mundo

A ⇒ B é uma **promessa**: "sempre que A acontecer, B acontece". A promessa só é quebrada num caso: A aconteceu e B não.

| A | B | A ⇒ B |
| --- | --- | --- |
| V | V | V |
| V | F | **F** |
| F | V | V |
| F | F | V |

::: pergunta
E então, no "Antes de ler, tente", eu menti?
::: resposta
Não. Não choveu (A falsa), então a promessa não foi posta à prova. Levar ou não o guarda-chuva não importa: A ⇒ B é verdadeira. É a terceira linha da tabela. O Teorema 1 das notas diz exatamente isso: com A falsa, A ⇒ B é sempre verdadeira.
:::

Três parentes da implicação A ⇒ B:

| Nome | Forma | Equivale a A ⇒ B? |
| --- | --- | --- |
| Recíproca | B ⇒ A | não |
| Contrária | ¬A ⇒ ¬B | não |
| **Contrapositiva** | ¬B ⇒ ¬A | **sim** |

A contrapositiva é uma ferramenta de prova: às vezes provar "se n² é par, então n é par" é difícil, mas "se n é ímpar, então n² é ímpar" é fácil, e as duas dizem a mesma coisa.

::: pergunta
"Se n é múltiplo de 4, então n é par." Escreva a recíproca e a contrapositiva. Qual delas é verdadeira?
::: resposta
Recíproca: "se n é par, então n é múltiplo de 4". Falsa (n = 6).
Contrapositiva: "se n não é par, então n não é múltiplo de 4". Verdadeira, como a original.
:::

## Passo 3: negar "e" e "ou" (leis de De Morgan)

- ¬(A ∧ B) é o mesmo que ¬A ∨ ¬B.
- ¬(A ∨ B) é o mesmo que ¬A ∧ ¬B.

E a negação de uma implicação: ¬(A ⇒ B) é A ∧ ¬B. ("Não é verdade que se chover eu levo guarda-chuva" = "choveu e eu não levei".)

Isso aparece direto em programação: `!(x > 0 && y > 0)` é o mesmo que `x <= 0 || y <= 0`.

## Passo 4: predicados e quantificadores

"n é par" não é proposição: depende de n. É um **predicado**, P(n). Vira proposição quando você fixa n ou usa um quantificador:

- **∀n ∈ ℕ, P(n)**: "para todo n, P(n)". Para mostrar que é falsa, basta **um** contraexemplo.
- **∃n ∈ ℕ, P(n)**: "existe n tal que P(n)". Para mostrar que é verdadeira, basta **um** exemplo.

Negar troca o quantificador e nega o de dentro:

- ¬(∀n, P(n)) é ∃n, ¬P(n).
- ¬(∃n, P(n)) é ∀n, ¬P(n).

::: pergunta
Negue: "todo aluno da turma passou em Discreta".
::: resposta
"Existe pelo menos um aluno da turma que não passou em Discreta." (E **não** "nenhum aluno passou", que é uma afirmação muito mais forte.)
:::

::: pergunta
Negue: ∀x ∈ ℝ, ∃y ∈ ℝ, y > x. A original é verdadeira?
::: resposta
Negação: ∃x ∈ ℝ, ∀y ∈ ℝ, y ≤ x ("existe um real maior ou igual a todos"). A original é verdadeira (para qualquer x, y = x + 1 serve), logo a negação é falsa.
:::

::: cuidado
A **ordem** dos quantificadores importa. "∀x ∃y, y > x" (para cada x existe um y maior, que pode depender de x) é verdadeira em ℝ. "∃y ∀x, y > x" (existe um y maior que todos) é falsa.
:::

::: caderno
Escreva uma promessa sua do tipo "se A então B" e preencha a tabela-verdade dela com situações reais. Depois escreva a contrapositiva com suas palavras.
:::

::: resumo
- A ⇒ B só é falsa com A verdadeira e B falsa.
- A ⇒ B equivale à contrapositiva ¬B ⇒ ¬A, não à recíproca.
- De Morgan: negar "e" vira "ou" de negações, e vice-versa.
- Negar ∀ vira ∃ com o predicado negado, e vice-versa. A ordem dos quantificadores importa.
:::
