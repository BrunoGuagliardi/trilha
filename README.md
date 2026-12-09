# Trilha

Site de estudo pessoal, um nível por vez. Abre no celular e no PC, sem servidor.

## Como funciona

- Só o nível atual fica visível. O primeiro está em `niveis/inicio.json`.
- Cada nível seguinte fica em `niveis/<id>.bin`, cifrado com AES-GCM. A chave vem da resposta do enigma do nível anterior (PBKDF2-SHA256, 250 mil iterações), e o nome do arquivo também sai dela. Não existe lista de níveis no repositório. Alguns arquivos `.bin` são iscas aleatórias, para que contar arquivos não diga quantos níveis existem.
- Cada nível só é escrito quando alguém chega nele. O texto-fonte com as respostas nunca entra no repositório.
- Respostas e gabaritos do nível aberto vêm só embaralhados. Não é segurança: serve para não bater o olho sem querer.
- O progresso fica no navegador (localStorage). Em outro aparelho, basta digitar a chave em "Tenho uma chave".

## Gerar um nível novo

```
node ferramentas/selar.mjs fonte-do-nivel.mjs --chave RESPOSTA_DO_ENIGMA_ANTERIOR
```

Isso cria `niveis/<id>.bin`. O arquivo de espera que a mesma chave abria é substituído, porque o nome é o mesmo.

## Por que o site é assim

| Escolha | Base | Nível de evidência |
| --- | --- | --- |
| Tentar antes de ver a explicação ou o gabarito | Sinha e Kapur (2021), *Review of Educational Research* 91: 761–798, g ≈ 0,36 a favor de resolver antes da instrução | Meta-análise |
| Exercícios com resposta a conferir, em vez de só ler | Adesope, Trevisan e Sundararajan (2017), *Review of Educational Research*, efeito da prática com testes | Meta-análise |
| Sem pontos, medalhas nem sequência | Sailer e Homner (2020), *Educational Psychology Review*: efeito de gamificação na motivação (g = 0,36) some nos estudos mais rigorosos; só o efeito cognitivo se mantém | Meta-análise, com aviso de baixa qualidade dos estudos |
| Caixinha surpresa só no fim, sem valor de troca | Deci, Koestner e Ryan (1999), *Psychological Bulletin*: recompensas tangíveis esperadas reduzem o interesse; recompensas inesperadas não tiveram efeito (d ≈ 0) | Meta-análise |
| Gancho com uma pergunta antes da resposta | Gruber, Gelman e Ranganath (2014), *Neuron*: curiosidade melhora a memória do que vem junto | Experimento (amostra pequena) |

Contra: nenhuma dessas pesquisas testou este formato exato, com um aluno só e níveis semanais. A validação é prática: usar por uma semana e ver se dá vontade de abrir o próximo nível.
