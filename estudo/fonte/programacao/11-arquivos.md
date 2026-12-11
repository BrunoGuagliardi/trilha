---
titulo: Arquivos
parte: Preparo para Programação 2
material: Ficha de Prog 2 (CI1002), item "manipulação de arquivos". Kernighan e Ritchie, seção 7.5 e apêndice B1
---

::: tente
Tudo que seu programa guarda em variáveis some quando ele termina. Como um jogo lembra do seu recorde de ontem?
:::

## Passo 1: abrir, usar, fechar

```c
#include <stdio.h>

int main(void)
{
    FILE *f = fopen("recorde.txt", "w");
    if (f == NULL) {
        perror("recorde.txt");
        return 1;
    }
    fprintf(f, "%d\n", 4200);
    fclose(f);
    return 0;
}
```

- `fopen(nome, modo)` abre e devolve um `FILE *`, ou `NULL` se falhar (arquivo não existe, sem permissão…). **Sempre confira**.
- `perror` imprime o nome que você passou e o motivo do erro, como "recorde.txt: No such file or directory".
- `fprintf(f, ...)` é o `printf` que escreve no arquivo.
- `fclose(f)` grava o que estava no *buffer* e libera o arquivo.

| Modo | Faz |
| --- | --- |
| `"r"` | lê; o arquivo precisa existir |
| `"w"` | escreve; **apaga** o conteúdo se já existir |
| `"a"` | escreve no fim, sem apagar |
| `"r+"` | lê e escreve; precisa existir |
| acrescentar `b` (`"rb"`, `"wb"`) | modo binário |

::: pergunta
Você abre com `"w"` um arquivo que já tinha 100 linhas e escreve uma. Quantas linhas ele tem depois?
::: resposta
Uma. O modo `"w"` zera o arquivo ao abrir. Para acrescentar, use `"a"`.
:::

## Passo 2: ler até o fim

```c
FILE *f = fopen("notas.txt", "r");
float x, soma = 0;
int n = 0;
if (f == NULL) { perror("notas.txt"); return 1; }
while (fscanf(f, "%f", &x) == 1) {
    soma += x;
    n++;
}
fclose(f);
if (n > 0) printf("média %.2f\n", soma / n);
```

O laço continua enquanto `fscanf` consegue ler **1** número. Quando o arquivo acaba (ou aparece algo que não é número), ele para.

Para ler linha a linha: `while (fgets(linha, sizeof(linha), f) != NULL) { ... }`.

::: cuidado
`while (!feof(f))` é uma armadilha conhecida: `feof` só fica verdadeiro **depois** de uma leitura falhar. O laço roda uma vez a mais e processa lixo (em geral, a última linha duas vezes). Teste o valor de retorno da própria leitura.
:::

## Passo 3: `stdin`, `stdout`, `stderr`

Todo programa já começa com três arquivos abertos:

| Nome | É | Exemplo |
| --- | --- | --- |
| `stdin` | entrada padrão (teclado) | `fgets(s, 100, stdin)` |
| `stdout` | saída padrão (tela) | `printf(...)` é `fprintf(stdout, ...)` |
| `stderr` | saída de erro (tela) | `fprintf(stderr, "erro\n")` |

No terminal, dá para redirecionar: `./prog < entrada.txt > saida.txt`. O programa nem percebe: continua lendo de `stdin` e escrevendo em `stdout`. É assim que muitos corretores automáticos testam trabalhos.

::: pergunta
Por que mensagens de erro devem ir para `stderr` e não para `stdout`?
::: resposta
Porque com `./prog > saida.txt` o `stdout` vai para o arquivo, e você não veria o erro na tela. O `stderr` continua aparecendo no terminal. Além disso, o erro não "suja" o arquivo de saída.
:::

## Passo 4: arquivos binários

Texto é legível, mas grande e lento de converter. Em binário, você grava os bytes da memória direto:

```c
typedef struct { int id; float nota; } registro_t;

registro_t r = {7, 9.5};
FILE *f = fopen("dados.bin", "wb");
if (f == NULL) { perror("dados.bin"); return 1; }
fwrite(&r, sizeof(registro_t), 1, f);   /* endereço, tamanho de um, quantos, arquivo */
fclose(f);
```

E para ler: `fread(&r, sizeof(registro_t), 1, f)`, que devolve quantos itens leu.

Para pular para uma posição: `fseek(f, 3 * sizeof(registro_t), SEEK_SET);` vai direto ao quarto registro, sem ler os anteriores.

::: pergunta
Um arquivo binário tem 10 registros de 8 bytes cada. Qual `fseek` leva ao começo do último?
::: resposta
`fseek(f, 9 * 8, SEEK_SET)`, ou seja, posição 72. Os registros são numerados de 0 a 9.
:::

::: cuidado
Um arquivo binário gravado num computador pode não ser lido igual em outro, se o tamanho dos tipos ou a ordem dos bytes (*endianness*) for diferente. Para trocar dados entre máquinas, texto é mais seguro.
:::

::: caderno
Escreva, com suas palavras, quando você usaria texto e quando usaria binário. Dê um exemplo de cada tirado de programas que você usa (jogos, planilhas, fotos).
:::

::: resumo
- `fopen` → confere `NULL` → usa → `fclose`.
- `"w"` apaga; `"a"` acrescenta.
- Leia em laço testando o retorno da leitura, não `feof`.
- `stdin`, `stdout`, `stderr` já vêm abertos. Erros vão para `stderr`.
- Binário: `fwrite`/`fread`/`fseek`; rápido, mas depende da máquina.
:::
