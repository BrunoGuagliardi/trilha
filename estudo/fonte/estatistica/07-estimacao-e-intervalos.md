---
titulo: Estimação e intervalos de confiança
parte: IV. Estimação
material: Ficha CE009, item IV (estimadores, estimação pontual e por intervalo, dimensionamento de amostras). Bussab e Morettin, cap. 11
---

::: tente
Uma pesquisa diz: "60% aprovam, margem de erro de 3 pontos, com 95% de confiança". O que você acha que "95% de confiança" quer dizer? Escreva antes de ler.
:::

## Passo 1: estimador e estimativa

- **Estimador**: a receita (ex.: "a média da amostra", X̄).
- **Estimativa**: o número que a receita deu numa amostra (ex.: 6,2).

Qualidades de um bom estimador:

| Qualidade | Quer dizer |
| --- | --- |
| Não viciado | em média, acerta o parâmetro: E(estimador) = parâmetro |
| Consistente | fica cada vez mais perto do parâmetro quando n cresce |
| Eficiente | entre os não viciados, tem a menor variância |

X̄ é não viciado para μ. A variância amostral com n − 1 no denominador é não viciada para σ² (por isso o n − 1).

## Passo 2: um número só não basta

A estimativa pontual quase nunca acerta exatamente. O **intervalo de confiança** dá uma faixa com uma medida de quanto confiar no **método**.

Para a média, com n grande (TCL):

x̄ ± z·s/√n

com z = 1,96 para 95% de confiança.

::: pergunta
100 estudantes dormem em média 6,2 horas, com desvio padrão amostral 1,5 hora. Dê o IC de 95% para a média da população.
::: resposta
Erro padrão: 1,5/√100 = 0,15. Margem: 1,96·0,15 ≈ 0,29. IC: 6,2 ± 0,29, ou seja, de cerca de **5,91 a 6,49** horas.
:::

## Passo 3: o que "95% de confiança" quer dizer

Se você repetisse a pesquisa muitas vezes, cada vez com uma amostra nova, e calculasse um intervalo em cada uma, cerca de **95% desses intervalos** conteriam a média verdadeira.

Não quer dizer "há 95% de probabilidade de μ estar neste intervalo aqui". Na visão clássica (frequentista), μ é fixo: ou está no intervalo, ou não está. Os 95% descrevem o **procedimento**.

::: pergunta
Compare com o que você escreveu no "tente". Estava perto?
::: resposta
A resposta "há 95% de chance de a aprovação verdadeira estar entre 57% e 63%" é a mais comum, e tecnicamente é a interpretação errada na estatística clássica. A certa fala de repetir o método. (Na estatística bayesiana existe um intervalo que tem a outra interpretação, mas não é o desta disciplina.)
:::

## Passo 4: intervalo para proporção

p̂ ± z·√(p̂(1 − p̂)/n)

::: pergunta
Numa amostra de 400 pessoas, 240 aprovam. IC de 95% para a proporção?
::: resposta
p̂ = 0,6. Erro padrão: √(0,6·0,4/400) = √0,0006 ≈ 0,0245. Margem: 1,96·0,0245 ≈ 0,048. IC: 0,6 ± 0,048, de cerca de **55,2% a 64,8%**.
:::

## Passo 5: quantas pessoas entrevistar

Isolando n na margem de erro E = z·√(p(1−p)/n):

n = z²·p(1 − p)/E²

Sem ideia de p, use p = 0,5, que dá o maior n possível (o caso mais conservador).

::: pergunta
Quantas pessoas para margem de 3 pontos (E = 0,03) com 95% de confiança?
::: resposta
n = 1,96²·0,25/0,03² = 3,8416·0,25/0,0009 ≈ 1067,1. Arredonde **para cima**: 1068 pessoas. Repare que não depende do tamanho da população (se ela for bem maior que a amostra): 1068 servem para Curitiba ou para o Brasil.
:::

## Passo 6: amostras pequenas

Com n pequeno e σ desconhecido (estimado por s), troca-se o z pelo valor da distribuição **t de Student** com n − 1 graus de liberdade, que tem caudas mais grossas. Para n = 10 e 95%, t ≈ 2,262 em vez de 1,96: o intervalo fica mais largo, porque há mais incerteza. Isso supõe dados aproximadamente normais.

::: cuidado
Dobrar a amostra **não** corta a margem pela metade. A margem cai com √n: para cortar pela metade, é preciso 4 vezes mais gente.
:::

::: caderno
Escreva a interpretação correta de "95% de confiança" com suas palavras, como se estivesse explicando para alguém da família.
:::

::: resumo
- Estimador (receita) × estimativa (número). Bom estimador: não viciado, consistente, eficiente.
- IC para média: x̄ ± z·s/√n. Para proporção: p̂ ± z·√(p̂(1−p̂)/n). z = 1,96 para 95%.
- 95% de confiança descreve o método, não um intervalo específico.
- n = z²p(1−p)/E²; sem p, use 0,5. Arredonde para cima.
:::
