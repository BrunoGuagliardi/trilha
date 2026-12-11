---
titulo: Entrada e saída, interrupções e barramentos
parte: Memória e E/S
material: Ficha CI1212, item "entrada/saída, interrupções e barramentos". Patterson e Hennessy, Organização e Projeto de Computadores, cap. 5 e 6 (seções de E/S; a numeração muda entre edições)
---

::: tente
O processador executa bilhões de instruções por segundo. Você digita umas 5 teclas por segundo. Como o processador "fica sabendo" de cada tecla sem desperdiçar tempo?
:::

## Passo 1: como o processador fala com um dispositivo

Os dispositivos (teclado, disco, rede) têm **registradores de controle e de dados**. O processador os acessa de dois jeitos:

- **E/S mapeada em memória**: alguns endereços não são memória, são registradores do dispositivo. Um `sw` nesse endereço manda um comando; um `lw` lê o estado. (É o mais comum, inclusive no MIPS.)
- **Instruções especiais de E/S**: instruções próprias, como `in` e `out` no x86.

## Passo 2: três formas de esperar o dispositivo

| Forma | Como | Bom para | Problema |
| --- | --- | --- | --- |
| *Polling* (consulta) | o processador pergunta de tempos em tempos "tem dado?" | dispositivos muito rápidos ou sistemas simples | gasta ciclos perguntando à toa |
| Interrupção | o dispositivo **avisa** o processador quando tem algo | teclado, rede, eventos raros | cada aviso tem um custo (salvar estado, trocar de contexto) |
| DMA | um controlador copia blocos inteiros entre dispositivo e memória sozinho, e só interrompe no fim | disco, rede, transferências grandes | precisa de hardware extra e cuidado com a cache |

::: pergunta
E então, como o teclado avisa?
::: resposta
Por **interrupção**. O processador trabalha em outras coisas; quando uma tecla é apertada, o controlador do teclado ativa um sinal de interrupção. O processador termina a instrução atual, salva o estado, pula para o tratador do sistema operacional, lê a tecla e volta ao que estava fazendo.
:::

::: pergunta
Um disco entrega 100 MB/s em blocos de 4 KB. Por que não usar uma interrupção por **byte**?
::: resposta
Seriam 100 milhões de interrupções por segundo, cada uma custando centenas de ciclos: o processador não faria mais nada. Com DMA, o controlador copia o bloco de 4 KB inteiro para a memória e interrompe uma vez por bloco: cerca de 25 mil interrupções por segundo (100 MB / 4 KB, aproximadamente).
:::

## Passo 3: interrupção e exceção

As duas fazem o processador parar o que está fazendo e desviar para o sistema operacional. A diferença é a origem:

- **Exceção**: vem de **dentro**, causada pela instrução atual (overflow, divisão por zero, falta de página).
- **Interrupção**: vem de **fora**, de um dispositivo, sem relação com a instrução atual.

(Alguns livros usam "interrupção" para as duas; confira a convenção do professor.)

## Passo 4: barramentos

Um **barramento** é um conjunto de fios compartilhados que liga componentes, com regras de quem fala quando. Tem linhas de **dados**, de **endereço** e de **controle**.

Hoje, as ligações rápidas tendem a ser **ponto a ponto** e seriais (como o PCI Express, com "pistas" independentes), em vez de um barramento paralelo compartilhado, porque fios paralelos longos e rápidos sofrem com interferência e diferenças de tempo entre os fios.

::: cuidado
Confundir largura de banda com latência. Um caminhão cheio de HDs atravessando o país tem largura de banda enorme e latência de dias. Para E/S, as duas importam, e cada aplicação sofre mais com uma delas.
:::

::: caderno
Faça uma analogia sua para *polling*, interrupção e DMA (por exemplo: ficar olhando o celular a cada minuto, deixar o som da notificação ligado, pedir para alguém resolver tudo e só te avisar no fim).
:::

::: resumo
- E/S mapeada em memória: `lw`/`sw` em endereços de dispositivos.
- *Polling* pergunta; interrupção avisa; DMA transfere sozinho e avisa no fim.
- Exceção vem da instrução; interrupção vem de fora.
- Barramentos compartilhados deram lugar a ligações ponto a ponto seriais.
:::
