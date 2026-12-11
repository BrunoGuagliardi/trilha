---
titulo: Tipo abstrato de dados (TAD)
parte: Revisão de Programação 1
material: Slides de C de Prog 1, slides 105 a 107 (biblioteca tVetor)
---

::: tente
Você usa `printf` desde o primeiro dia. Você sabe como ele é implementado por dentro? Precisou saber para usar? O que isso tem a ver com "abstrato"?
:::

## Passo 1: a ideia

Um **tipo abstrato de dados** é um tipo que você usa **só pelas operações**, sem mexer no que tem dentro. Como um controle remoto: você aperta "volume +" e não abre a caixa.

Os slides montam um `tVetor`: um vetor que sabe o próprio tamanho e confere os limites. Esta é a interface, com os comentários resumidos:

```c
/* tvetor.h */
typedef struct structVetor {
    int *vet;
    int size;
    int last;
} tVetor;

/* inicializa o tVetor com 'size' posições; devolve 1 se deu certo, 0 se não */
int create_tV(tVetor *v, int size);
/* libera a memória do vet */
void destroy_tV(tVetor *v);
/* redimensiona; devolve 0 em caso de erro ou o tamanho anterior */
int resize_tV(tVetor *v, int newsize);
/* coloca 'e' na posição 'pos'; devolve -1 se pos estiver fora */
int set_tV(tVetor v, int pos, int e);
/* lê a posição 'pos' em *e; devolve -1 se pos estiver fora */
int get_tV(tVetor v, int pos, int *e);
/* devolve o tamanho */
int size_tV(tVetor v);
```

Quem usa **nunca** escreve `v.vet[3]` direto. Usa `set_tV` e `get_tV`, que conferem o índice. O erro do "stack smashing" da página de vetores deixa de ser possível.

## Passo 2: o que ganhamos

1. **Segurança**: a conferência de limites fica num lugar só.
2. **Troca de implementação**: amanhã o `tVetor` pode crescer sozinho com `realloc`, e nenhum programa que o usa precisa mudar.
3. **Leitura**: `set_tV(notas, i, 10)` diz o que faz.

::: pergunta
Escreva no papel uma implementação de `get_tV`. Lembre: devolve −1 se `pos` estiver fora, e guarda o valor em `*e` se estiver dentro.
::: resposta
Uma versão possível (o valor de retorno para o caso de sucesso é escolha de projeto; aqui, 0):

```c
int get_tV(tVetor v, int pos, int *e)
{
    if (pos < 0 || pos >= v.size)
        return -1;
    *e = v.vet[pos];
    return 0;
}
```

Repare no `pos >= v.size` (e não `>`): a última posição válida é `size - 1`.
:::

## Passo 3: os TADs clássicos que vêm de Prog 1

A ficha de Prog 1 inclui listas, pilhas e filas. São TADs definidos pelas operações:

| TAD | Operações principais | Regra | Exemplo do dia a dia |
| --- | --- | --- | --- |
| Pilha | empilha, desempilha, topo | o último que entra é o primeiro que sai (LIFO) | pilha de pratos; o "desfazer" do editor |
| Fila | enfileira, desenfileira | o primeiro que entra é o primeiro que sai (FIFO) | fila do RU; fila de impressão |
| Lista | insere, remove, busca em qualquer posição | sem regra de ponta | playlist |

Cada um pode ser implementado com vetor ou com **lista encadeada** (nós ligados por ponteiros):

```c
typedef struct nodo {
    int valor;
    struct nodo *prox;
} nodo_t;
```

Cada nó guarda um valor e o endereço do próximo. O último aponta para `NULL`.

::: pergunta
Empilhe 1, 2, 3, desempilhe uma vez, empilhe 4, desempilhe duas vezes. Quais valores saíram, em ordem? E se fosse uma fila (enfileirar e desenfileirar)?
::: resposta
Pilha: saem 3, depois 4 e 2. Sobra o 1.

Fila: saem 1, depois 2 e 3. Sobra o 4.
:::

::: pergunta
Inserir um valor no **começo** de uma lista encadeada exige mover os outros elementos? E num vetor?
::: resposta
Na lista encadeada, não: cria-se um nó novo, o `prox` dele aponta para o antigo primeiro, e o começo da lista passa a ser o nó novo. São três passos, qualquer que seja o tamanho. No vetor, é preciso empurrar todos os elementos uma casa para a direita: quanto maior o vetor, mais trabalho.
:::

::: cuidado
Ao remover um nó de uma lista encadeada, guarde o `prox` **antes** do `free`. Depois do `free`, ler `nodo->prox` é uso de memória liberada.
:::

::: caderno
Desenhe uma lista encadeada com 3 nós (caixinha com valor e seta). Depois desenhe, em 3 quadros, a inserção de um nó novo no começo.
:::

::: resumo
- TAD = tipo usado só pelas operações; o interior fica escondido.
- O `.h` mostra as operações; o `.c` esconde como são feitas.
- Pilha: último a entrar sai primeiro. Fila: primeiro a entrar sai primeiro.
- Lista encadeada: nós com `valor` e `prox`; o último aponta para `NULL`.
:::
