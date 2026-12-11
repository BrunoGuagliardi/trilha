---
titulo: Strings a fundo
parte: Preparo para Programação 2
material: Ficha de Prog 2 (CI1002), item "manipulação de strings". Kernighan e Ritchie, cap. 5 e apêndice B3
---

::: tente
Você quer ler o nome completo de uma pessoa, "Ana Maria Souza". Com `scanf("%s", nome);`, o que vai parar em `nome`?
:::

## Passo 1: por que `scanf("%s")` não serve

`%s` lê até o primeiro **espaço**. Com "Ana Maria Souza", `nome` fica só com "Ana", e o resto fica esperando na entrada para a próxima leitura. Pior: `%s` não sabe o tamanho de `nome` e pode escrever além do fim.

A ferramenta certa é o `fgets`:

```c
char nome[100];
if (fgets(nome, sizeof(nome), stdin) != NULL) {
    /* nome tem a linha inteira, com o '\n' do Enter no fim (se coube) */
}
```

`fgets(destino, tamanho, de_onde)` lê **no máximo** `tamanho - 1` caracteres e sempre põe o `'\0'`. Nunca estoura.

## Passo 2: tirar o `'\n'` do fim

```c
#include <string.h>

nome[strcspn(nome, "\n")] = '\0';
```

`strcspn(s, "\n")` devolve a posição do primeiro `'\n'` (ou o tamanho da string, se não houver). Trocar essa posição por `'\0'` corta a string ali.

::: pergunta
Com `char s[5]; fgets(s, 5, stdin);` e o usuário digitando `abcdefg` + Enter, o que fica em `s`?
::: resposta
`"abcd"`: 4 caracteres e o `'\0'`. O resto (`efg\n`) continua na entrada, esperando a próxima leitura.
:::

## Passo 3: as funções "n", que respeitam limites

| Perigosa | Mais segura | Diferença |
| --- | --- | --- |
| `strcpy(d, o)` | `strncpy(d, o, n)` ou `snprintf(d, n, "%s", o)` | limitam quanto escrevem |
| `strcat(d, o)` | `strncat(d, o, n)` | `n` é quanto **acrescentar**, não o tamanho total |
| `sprintf(d, ...)` | `snprintf(d, n, ...)` | `snprintf` sempre termina com `'\0'` |

::: cuidado
`strncpy` **não** põe `'\0'` se a origem tiver `n` caracteres ou mais. Por isso muita gente prefere `snprintf(d, sizeof(d), "%s", o)`, que sempre termina a string.
:::

## Passo 4: percorrer uma string

O padrão de quase todo exercício de string:

```c
int conta_vogais(const char *s)
{
    int i, n = 0;
    for (i = 0; s[i] != '\0'; i++)
        if (strchr("aeiouAEIOU", s[i]) != NULL)
            n++;
    return n;
}
```

- O laço para no `'\0'`, não num tamanho fixo.
- `const char *` promete que a função não altera a string. Ajuda o compilador a pegar erros.
- `strchr(texto, c)` devolve um ponteiro para a primeira ocorrência de `c` em `texto`, ou `NULL`.

`<ctype.h>` tem testes prontos: `isdigit(c)`, `isalpha(c)`, `isspace(c)`, `toupper(c)`, `tolower(c)`.

::: pergunta
Escreva no papel `void maiusculas(char *s)`, que troca todas as letras por maiúsculas, usando `toupper`.
::: resposta
```c
#include <ctype.h>
void maiusculas(char *s)
{
    int i;
    for (i = 0; s[i] != '\0'; i++)
        s[i] = toupper((unsigned char) s[i]);
}
```
O `(unsigned char)` evita um problema com caracteres acentuados, que em algumas máquinas viram `char` negativo, e `toupper` de negativo é indefinido.
:::

## Passo 5: quebrar uma linha em pedaços

Ler um arquivo CSV como `ana,20,8.5` é muito comum em Prog 2. Dois caminhos:

```c
char nome[50];
int idade;
float nota;
sscanf(linha, "%49[^,],%d,%f", nome, &idade, &nota);
```

`%49[^,]` lê até 49 caracteres que **não** são vírgula. O `sscanf` é o `scanf` que lê de uma string em vez do teclado.

Ou com `strtok`, que corta a string nos separadores:

```c
char *pedaco = strtok(linha, ",");
while (pedaco != NULL) {
    printf("[%s]\n", pedaco);
    pedaco = strtok(NULL, ",");
}
```

::: cuidado
`strtok` **altera** a string original (troca os separadores por `'\0'`) e guarda estado escondido entre chamadas. Não use em string constante (`char *s = "a,b";`) e não use duas ao mesmo tempo.
:::

::: pergunta
Qual é a diferença entre `char s[] = "oi";` e `char *s = "oi";`? Em qual delas `s[0] = 'O';` é permitido?
::: resposta
`char s[] = "oi";` cria um **vetor** de 3 bytes na sua variável, com uma cópia do texto: pode alterar. `char *s = "oi";` cria um **ponteiro** para um texto constante guardado numa região só de leitura: alterar é comportamento indefinido e em geral dá *segmentation fault*.
:::

::: caderno
Faça uma tabela de duas colunas: "lê do teclado" (`scanf`, `fgets`) e "lê de uma string" (`sscanf`, `strtok`), com um exemplo seu em cada.
:::

::: resumo
- Linha inteira: `fgets`. Tire o `'\n'` com `strcspn`.
- Prefira as versões que recebem o tamanho (`snprintf`, `strncat`).
- Percorra até o `'\0'`. Use `const` quando não for alterar.
- `sscanf` e `strtok` quebram linhas em campos; `strtok` altera a string.
:::
