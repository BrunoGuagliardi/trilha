---
titulo: Amostragem
parte: II. Amostragem
material: Ficha CE009, item II (amostragem probabilística). Bussab e Morettin, cap. 10
---

::: tente
Para saber o que os estudantes da UFPR acham do RU, você entrevista as 200 primeiras pessoas da fila do RU num dia. Qual é o problema dessa amostra?
:::

## Passo 1: população e amostra

- **População**: todos os elementos sobre os quais você quer concluir algo (todos os estudantes da UFPR).
- **Amostra**: a parte que você de fato observa.
- **Parâmetro**: um número da população (a proporção verdadeira de quem gosta do RU, p). Em geral, desconhecido.
- **Estatística**: um número calculado da amostra (a proporção na amostra, p̂). Usada para estimar o parâmetro.

::: pergunta
E o problema da fila do RU?
::: resposta
Quem está na fila já escolheu comer no RU. Quem não gosta e nunca vai não tem chance de ser entrevistado. A amostra é **viciada** (tem viés de seleção): tende a superestimar quem gosta. Aumentar para 2.000 pessoas da fila não resolve: o viés continua.
:::

## Passo 2: amostragem probabilística

Uma amostra é **probabilística** quando todo elemento da população tem uma chance **conhecida** (e não nula) de entrar. Só assim dá para medir o erro com as ferramentas de inferência (páginas de estimação e testes).

| Técnica | Como | Quando é boa |
| --- | --- | --- |
| Aleatória simples | sorteia n da lista completa, todos com a mesma chance | há uma lista de todos |
| Sistemática | sorteia um começo e pega um a cada k | lista longa sem padrão periódico |
| Estratificada | divide em grupos (estratos) e sorteia dentro de cada um | grupos muito diferentes entre si (ex.: cursos) |
| Por conglomerados | sorteia grupos inteiros (turmas, quarteirões) e observa todos dentro | não há lista de pessoas, mas há de grupos |

::: pergunta
Você quer estimar a média de horas de estudo por semana na UFPR e sabe que ela varia muito entre cursos. Que técnica escolheria e por quê?
::: resposta
Estratificada por curso (ou por setor): sorteia alunos dentro de cada curso, em número proporcional ao tamanho do curso. Assim nenhum curso fica de fora por azar, e a estimativa fica mais precisa do que a aleatória simples com o mesmo n.
:::

::: pergunta
Qual é a diferença entre estratos e conglomerados?
::: resposta
Nos **estratos**, você sorteia **dentro de todos** os grupos (todo grupo aparece). Nos **conglomerados**, você sorteia **alguns grupos** e observa tudo dentro deles (grupos não sorteados ficam de fora). Estratos funcionam melhor quando os grupos são diferentes entre si; conglomerados, quando cada grupo é parecido com a população inteira e é mais barato ir a poucos lugares.
:::

## Passo 3: amostras não probabilísticas

Questionário de Instagram, "quem quiser responder", entrevistar quem passa na rua: são amostras de **conveniência** ou **voluntárias**. Podem servir para explorar uma ideia, mas não permitem calcular margem de erro, porque ninguém sabe a chance de cada pessoa ter respondido.

::: cuidado
Amostra grande não corrige amostra viciada. Um exemplo histórico muito citado: em 1936, a revista Literary Digest recebeu cerca de 2,4 milhões de respostas e previu a derrota de Roosevelt, que venceu com folga. A lista de contatos e quem decidiu responder eram viciados.
:::

::: caderno
Escreva uma pesquisa que você gostaria de fazer (sobre a turma, a família, um jogo) e diga qual técnica de amostragem usaria e qual viés você mais teria medo de ter.
:::

::: resumo
- Parâmetro (população, desconhecido) × estatística (amostra, calculada).
- Probabilística: chance conhecida para todos. Só assim há margem de erro.
- Aleatória simples, sistemática, estratificada, conglomerados.
- Viés não diminui com n maior.
:::
