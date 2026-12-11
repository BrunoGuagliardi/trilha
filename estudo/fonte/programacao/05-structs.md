---
titulo: Structs, ou como juntar dados que andam juntos
parte: Revisão de Programação 1
material: Slides de C de Prog 1, slides 45 a 50
---

::: tente
Você precisa guardar 100 alunos, cada um com nome, matrícula e nota. Como faria só com vetores? Quantos vetores seriam? O que pode dar errado ao ordenar por nota?
:::

## Passo 1: o problema

Só com vetores, você teria três vetores paralelos: `nome[100]`, `matricula[100]`, `nota[100]`. O aluno `i` é a combinação `nome[i]`, `matricula[i]`, `nota[i]`. Se você ordena `nota` e esquece de trocar os outros dois, os dados se misturam: a nota de um vai para o outro.

O `struct` junta as três coisas num tipo só.

## Passo 2: declarar e usar

```c
struct ponto {
    float x;
    float y;
};

int main(void) {
    struct ponto p;
    p.x = 3.0;
    p.y = 4.0;
    printf("(%.1f, %.1f)\n", p.x, p.y);
    return 0;
}
```

- `struct ponto` agora é um **tipo**, como `int`.
- Os campos são acessados com ponto: `p.x`.

Com `typedef` você dá um nome curto ao tipo:

```c
typedef struct {
    float x, y;
} ponto_t;

ponto_t a = {1.0, 2.0};
```

## Passo 3: struct em função

Struct **é copiada** quando vai como parâmetro (diferente de vetor). E pode ser devolvida por `return`:

```c
#include <math.h>

float distancia(ponto_t a, ponto_t b)
{
    return sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y));
}
```

Lembre de compilar com `-lm` por causa do `sqrt`.

::: pergunta
Quanto dá `distancia` entre (0, 0) e (3, 4)?
::: resposta
5, porque √(3² + 4²) = √25 = 5.
:::

## Passo 4: struct dentro de struct

O slide 49 monta um triângulo com três pontos:

```c
typedef struct {
    ponto_t a, b, c;
} triangulo_t;

float perimetro(triangulo_t t)
{
    return distancia(t.a, t.b) + distancia(t.b, t.c) + distancia(t.c, t.a);
}
```

Para acessar o `x` do primeiro vértice: `t.a.x`. Lê-se da esquerda para a direita: "do triângulo t, o ponto a, a coordenada x".

::: pergunta
Qual é o perímetro do triângulo com vértices (0, 0), (3, 0) e (3, 4)?
::: resposta
12. Os lados medem 3, 4 e 5.
:::

## Passo 5: vetor de structs

```c
typedef struct {
    char nome[50];
    int matricula;
    float nota;
} aluno_t;

aluno_t turma[100];
turma[0].nota = 8.5;
```

Agora ordenar por nota troca o aluno **inteiro** de lugar, e os dados nunca se misturam.

::: pergunta
Se `aluno_t` tem uma string de 50 bytes, um `int` e um `float`, e você passa um `aluno_t` por valor para uma função, o que é copiado?
::: resposta
A struct inteira, incluindo os 50 bytes do nome (mais o `int`, o `float` e talvez alguns bytes de alinhamento). Com structs grandes, costuma-se passar um **ponteiro** para a struct, que copia só um endereço. Aí o acesso vira `p->nota`, que é o mesmo que `(*p).nota`. Isso volta na página de ponteiros.
:::

::: cuidado
Comparar structs com `==` não compila em C. É preciso comparar campo a campo.
:::

::: caderno
Escolha algo do seu dia que tenha vários dados juntos (um filme, uma música, um treino) e escreva o `typedef struct` dele no caderno, com pelo menos um campo string e um numérico.
:::

::: resumo
- `struct` junta dados diferentes que descrevem uma coisa só.
- Campo com ponto (`p.x`); por ponteiro com seta (`ptr->x`).
- Struct é copiada ao passar para função; vetor não.
- Vetor de structs evita os vetores paralelos.
:::
