---
titulo: Correlação e regressão linear
parte: VII. Correlação e regressão
material: Ficha CE009, item VII. Bussab e Morettin, cap. 4 e 16
---

::: tente
Cidades com mais sorveterias têm mais afogamentos. Sorvete causa afogamento? Que outra explicação você daria?
:::

## Passo 1: o gráfico de dispersão

Horas de estudo (x) e nota (y) de 5 alunos:

| x (horas) | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| y (nota) | 52 | 58 | 61 | 69 | 75 |

Num gráfico com x no eixo horizontal e y no vertical, os pontos sobem quase numa reta. Antes de qualquer conta, **desenhe**.

## Passo 2: o coeficiente de correlação r

r mede a força da relação **linear**, de −1 a 1:

- r perto de 1: sobe junto, quase em reta.
- r perto de −1: um sobe, o outro desce, quase em reta.
- r perto de 0: sem relação **linear** (pode haver outra, como uma curva).

Com as somas Sxx = ∑(x − x̄)², Syy = ∑(y − ȳ)² e Sxy = ∑(x − x̄)(y − ȳ):

r = Sxy / √(Sxx·Syy).

No exemplo: x̄ = 3, ȳ = 63. Sxx = 10, Syy = 330, Sxy = 57.

::: pergunta
Calcule r. (√3300 ≈ 57,45.)
::: resposta
r = 57/√(10·330) = 57/57,45 ≈ **0,992**. Correlação linear positiva muito forte.
:::

## Passo 3: a reta de regressão

A reta que melhor prevê y a partir de x, no sentido de **mínimos quadrados** (menor soma dos quadrados das distâncias verticais dos pontos à reta):

ŷ = a + b·x, com b = Sxy/Sxx e a = ȳ − b·x̄.

::: pergunta
Ache a reta e preveja a nota de quem estuda 6 horas.
::: resposta
b = 57/10 = 5,7 pontos por hora. a = 63 − 5,7·3 = 45,9. Reta: ŷ = 45,9 + 5,7x.

Para x = 6: ŷ = 45,9 + 34,2 = 80,1.
:::

O **R²** (= r², na regressão simples) diz a fração da variação de y explicada pela reta. Aqui, 0,992² ≈ 0,98: a reta explica cerca de 98% da variação das notas **nestes dados**.

## Passo 4: testar se a correlação é real

Com poucos pontos, um r alto pode sair por acaso. A ficha inclui o teste de H₀: ρ = 0 (ρ é a correlação na população), com a estatística

t = r·√(n − 2)/√(1 − r²), que sob H₀ segue t de Student com n − 2 graus de liberdade.

No exemplo: t = 0,992·√3/√(1 − 0,984) ≈ 13,8, muito acima do valor crítico (≈ 3,18 para 3 gl a 5%). Rejeita-se ρ = 0.

## Passo 5: o que a regressão não diz

::: pergunta
E o sorvete do "Antes de ler, tente"?
::: resposta
Há uma terceira variável: o **calor**. No verão, mais gente toma sorvete e mais gente nada. Sorvete e afogamento estão correlacionados, mas um não causa o outro. Isso se chama **variável de confusão**.
:::

::: cuidado
Três erros clássicos. (1) **Correlação não é causalidade**: só um experimento controlado (com sorteio de quem recebe o tratamento) mostra causa com segurança. (2) **Extrapolar**: prever a nota de quem estuda 20 horas com essa reta dá 160, numa prova que vai até 100. A reta só vale perto dos dados. (3) **r ≈ 0 não quer dizer "sem relação"**: pontos em forma de U têm r perto de zero e relação forte.
:::

::: caderno
Pense em duas coisas do seu dia que parecem andar juntas. Escreva se acha que uma causa a outra, e uma variável de confusão que poderia explicar a relação.
:::

::: resumo
- Primeiro o gráfico de dispersão.
- r = Sxy/√(SxxSyy), de −1 a 1; mede relação linear.
- Reta de mínimos quadrados: b = Sxy/Sxx, a = ȳ − bx̄.
- R² = fração da variação explicada.
- Correlação não é causa. Não extrapole.
:::
