---
titulo: Memória virtual
parte: Memória e E/S
material: Ficha CI1212, item "memória virtual". Patterson e Hennessy, Organização e Projeto de Computadores, seção 5.7
---

::: tente
Dois programas rodando ao mesmo tempo imprimem o endereço de uma variável com `printf("%p")`, e às vezes aparece **o mesmo endereço** nos dois. Como os dois podem usar o mesmo endereço sem um estragar a variável do outro?
:::

## Passo 1: cada programa vê sua própria memória

Com memória virtual, os endereços que o programa usa são **virtuais**. O hardware, com ajuda do sistema operacional, traduz cada um para um endereço **físico** na RAM. Dois programas podem usar o mesmo endereço virtual, que é traduzido para lugares físicos diferentes.

Isso dá três coisas:

1. **Proteção**: um programa não alcança a memória do outro.
2. **Ilusão de memória grande**: partes pouco usadas podem ficar no disco.
3. **Simplicidade**: todo programa pode ser compilado como se começasse no mesmo endereço.

## Passo 2: páginas

A memória é dividida em **páginas** de tamanho fixo (4 KB é comum). O endereço virtual se divide em:

| Número da página virtual | Deslocamento na página |
| --- | --- |

A **tabela de páginas** (uma por processo, mantida pelo sistema operacional) diz, para cada página virtual, em qual página física ela está, ou que ela está no disco. O deslocamento passa direto, sem tradução.

::: pergunta
Endereços virtuais de 32 bits e páginas de 4 KB. Quantos bits de deslocamento? Quantas páginas virtuais um processo pode ter?
::: resposta
4 KB = 2¹² bytes → 12 bits de deslocamento. Sobram 20 bits para o número da página: 2²⁰ ≈ 1 milhão de páginas virtuais.
:::

## Passo 3: falta de página

Se a página não está na RAM, acontece uma **falta de página** (*page fault*), que é uma exceção:

1. O sistema operacional escolhe uma página física para liberar (se a escolhida estiver suja, grava no disco).
2. Traz a página pedida do disco.
3. Atualiza a tabela de páginas.
4. Reexecuta a instrução que falhou.

Ir ao disco custa **milhões** de ciclos. Por isso as páginas são grandes, a colocação é totalmente associativa (qualquer página virtual em qualquer física), a escrita é *write-back*, e o algoritmo de substituição se aproxima do LRU.

::: pergunta
Por que a memória virtual usa *write-back* e não *write-through*?
::: resposta
Porque escrever no disco a cada `sw` seria lentíssimo (milhões de ciclos por escrita). Com *write-back*, a página só vai para o disco quando sai da RAM, e só se estiver suja.
:::

## Passo 4: a TLB

Consultar a tabela de páginas na memória a cada acesso dobraria o tempo de toda leitura (um acesso para traduzir, outro para o dado). A solução é uma cache pequena e rápida só de traduções: a **TLB** (*translation lookaside buffer*). Pela localidade, ela acerta na grande maioria das vezes.

Ordem de um acesso típico: endereço virtual → TLB → (se falhar, tabela de páginas) → endereço físico → cache → (se falhar, memória).

::: pergunta
O que acontece quando um programa acessa um endereço que não pertence a ele (por exemplo, um ponteiro `NULL`)?
::: resposta
A tradução falha: a tabela de páginas marca aquela página como inválida para o processo. O hardware gera uma exceção, e o sistema operacional encerra o programa. No Linux, é o famoso ***segmentation fault*** de Prog 1. Agora você sabe de onde ele vem.
:::

::: cuidado
Confundir cache com memória virtual. As duas usam a mesma ideia (guardar o que vai ser usado num nível mais rápido), mas a cache é toda em hardware e fica entre o processador e a RAM; a memória virtual tem o sistema operacional no meio e fica entre a RAM e o disco.
:::

::: caderno
Desenhe o caminho de um acesso à memória: processador → TLB → tabela de páginas → cache → RAM → disco, marcando com uma cor o caminho rápido (tudo acerta) e com outra o caminho lento (falta de página).
:::

::: resumo
- Endereço virtual → físico, página a página; deslocamento passa direto.
- Proteção, ilusão de memória grande e simplicidade.
- Falta de página: exceção, o sistema operacional traz do disco.
- TLB: cache de traduções.
- *Segmentation fault* = acesso a página inválida.
:::
