---
titulo: Análise de variância (ANOVA) a um critério
parte: VI. Análise de variância
material: Ficha CE009, item VI. Bussab e Morettin, cap. 15
---

::: tente
Três métodos de estudo, quatro alunos em cada. Notas: método A: 6, 7, 8, 7. Método B: 8, 9, 10, 9. Método C: 5, 6, 7, 6. As médias são diferentes. Mas será que a diferença é real ou só acaso? O que você olharia para decidir?
:::

## Passo 1: por que não fazer vários testes t

Comparar A com B, A com C e B com C são 3 testes. Se cada um tem 5% de chance de falso positivo, a chance de **pelo menos um** falso positivo passa de 14% (1 − 0,95³ ≈ 0,14). A ANOVA testa tudo de uma vez:

- H₀: as médias dos grupos são todas iguais.
- H₁: pelo menos uma é diferente.

## Passo 2: a ideia: comparar duas variações

A variação total dos dados se divide em duas partes:

- **Entre grupos**: o quanto as médias dos grupos se afastam da média geral.
- **Dentro dos grupos**: o quanto cada nota se afasta da média do **seu** grupo (o "ruído").

Se a variação entre grupos é **grande comparada** com a variação dentro, as médias provavelmente são diferentes de verdade.

## Passo 3: as contas, com o exemplo

Médias: A = 7, B = 9, C = 6. Média geral: 88/12 ≈ 7,33.

**Soma de quadrados entre** (cada grupo tem 4 alunos):

SQE = 4·[(7 − 7,33)² + (9 − 7,33)² + (6 − 7,33)²] ≈ 4·[0,11 + 2,78 + 1,78] ≈ 18,67.

**Soma de quadrados dentro**: em cada grupo, os desvios são −1, 0, 1, 0, que somam 2 ao quadrado. Três grupos: SQD = 6.

**Graus de liberdade**: entre = k − 1 = 2; dentro = N − k = 12 − 3 = 9.

**Quadrados médios**: QME = 18,67/2 ≈ 9,33; QMD = 6/9 ≈ 0,67.

**Estatística F** = QME/QMD ≈ 14,0.

| Fonte | SQ | gl | QM | F |
| --- | --- | --- | --- | --- |
| Entre | 18,67 | 2 | 9,33 | 14,0 |
| Dentro | 6,00 | 9 | 0,67 | |
| Total | 24,67 | 11 | | |

## Passo 4: decidir

Sob H₀, F segue a distribuição **F de Snedecor** com (2, 9) graus de liberdade. O valor crítico a 5% é cerca de 4,26. Como 14,0 > 4,26, rejeita-se H₀. (O valor-p é cerca de 0,002.)

::: pergunta
Se as notas dentro de cada grupo fossem muito mais espalhadas (por exemplo, A: 3, 7, 11, 7), mantendo as médias, o que aconteceria com F?
::: resposta
SQD aumentaria muito (em A, os desvios seriam −4, 0, 4, 0, soma dos quadrados 32), QMD cresceria e F diminuiria. Com muito ruído dentro dos grupos, a mesma diferença de médias deixa de ser convincente.
:::

::: pergunta
A ANOVA rejeitou H₀. Isso diz **qual** método é diferente?
::: resposta
Não. Diz só que pelo menos uma média difere. Para saber quais, faz-se depois uma comparação múltipla (como o teste de Tukey), que controla o erro de fazer várias comparações.
:::

::: cuidado
A ANOVA supõe grupos independentes, dados aproximadamente normais em cada grupo e variâncias parecidas entre os grupos. E mostra **associação**, não causa: se os alunos escolheram o método, talvez os melhores tenham escolhido o B.
:::

::: caderno
Desenhe três grupos de pontos numa reta duas vezes: uma em que as médias diferem e os grupos são "apertados" (F grande), outra com as mesmas médias e grupos espalhados (F pequeno). Escreva embaixo o que F compara.
:::

::: resumo
- ANOVA testa se k médias são iguais, de uma vez só.
- Variação total = entre grupos + dentro dos grupos.
- F = QM entre / QM dentro. F grande ⇒ rejeita H₀.
- Rejeitar não diz qual grupo difere; use comparações múltiplas.
:::
