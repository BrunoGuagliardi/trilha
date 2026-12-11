// Gera as páginas abertas de "Estudo livre" a partir de estudo/fonte/<materia>/*.md
// Uso: npm run estudo   (ou: node ferramentas/estudo.mjs)
//
// Formato de cada fonte:
//   ---
//   titulo: Piso e teto
//   parte: Parte I. Indução            (opcional: agrupa no índice da matéria)
//   material: Notas do Renato Carmo, unidades 5 e 6
//   ---
//   texto em Markdown, com blocos especiais:
//     ::: pergunta          pergunta de autoteste (fica visível)
//     ::: resposta          resposta (fica escondida até clicar)
//     :::                   fecha
//     ::: tente             "antes de ler, tente" (caixa tracejada)
//     ::: cuidado           erro comum
//     ::: caderno           o que vale anotar com as próprias palavras
//     ::: resumo            resumo final da página

import { marked } from 'marked';
import fs from 'node:fs';
import path from 'node:path';

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const FONTE = path.join(RAIZ, 'estudo', 'fonte');
const SAIDA = path.join(RAIZ, 'estudo');

const MATERIAS = [
  {
    id: 'programacao',
    nome: 'Programação',
    codigo: 'CI1001 → CI1002',
    resumo: 'Revisão de Programação 1 (C) com os slides da disciplina, e o que vem em Programação 2.',
    ementas: [
      ['Ficha de Programação 1 (CI1001)', 'https://www.inf.ufpr.br/bcc/periodos/2021-2/ci1001.pdf'],
      ['Ficha de Programação 2 (CI1002)', 'https://www.inf.ufpr.br/bcc/periodos/2021-1/CI1002.pdf'],
    ],
    ementaTexto: 'Prog 1: Linux, ferramentas, C, structs, ponteiros e alocação, tipos abstratos de dados, listas, filas e pilhas, teste e depuração. Prog 2: strings, preprocessador, C avançado, arquivos, ponteiros avançados, Makefile, teste e depuração, bibliotecas e um projeto final.',
  },
  {
    id: 'discreta',
    nome: 'Matemática Discreta',
    codigo: 'CI1237',
    resumo: 'Indução, recorrências e contagem, na ordem das notas de aula do Renato Carmo.',
    ementas: [['Ficha de Matemática Discreta (CI1237)', 'https://www.inf.ufpr.br/bcc/periodos/2021-2/ci1237.pdf']],
    ementaTexto: 'Indução (lógica, conjuntos, somatórios, aproximação assintótica, piso e teto, indução), recorrências (iteração, lineares homogêneas e não homogêneas, somatórios) e contagem (bijeções, casa dos pombos, sequências, funções, subconjuntos, permutações, binomiais, composições, inclusão/exclusão).',
  },
  {
    id: 'estatistica',
    nome: 'Introdução à Estatística',
    codigo: 'CE009',
    resumo: 'Descritiva, probabilidade, inferência, ANOVA e regressão, como na ficha da turma da BCC.',
    ementas: [['Ficha de Introdução à Estatística (CE009, turma BCC)', 'https://www.inf.ufpr.br/bcc/periodos/2021-1/CE009.pdf']],
    ementaTexto: 'Estatística descritiva, amostragem, probabilidade e variáveis aleatórias, estimação e intervalos de confiança, testes de hipóteses, ANOVA a um critério, correlação e regressão linear.',
  },
  {
    id: 'arquitetura',
    nome: 'Arquitetura de Computadores',
    codigo: 'CI1212',
    resumo: 'Do bit ao processador MIPS com pipeline, e a hierarquia de memória.',
    ementas: [['Ficha de Arquitetura de Computadores (CI1212)', 'https://www.inf.ufpr.br/bcc/periodos/2021-2/ci1212.pdf']],
    ementaTexto: 'Representação binária, aritmética de inteiros e ponto flutuante, MIPS monociclo e multiciclo, desempenho, pipeline e hazards, superescalar, entrada/saída e interrupções, cache e memória virtual. Pré-requisito: CI1210 (Projetos Digitais e Microprocessadores).',
  },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function lerFonte(arquivo) {
  const bruto = fs.readFileSync(arquivo, 'utf8').replace(/\r\n/g, '\n');
  const m = bruto.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) throw new Error(`${arquivo}: falta o cabeçalho ---`);
  const meta = {};
  for (const linha of m[1].split('\n')) {
    const i = linha.indexOf(':');
    if (i > 0) meta[linha.slice(0, i).trim()] = linha.slice(i + 1).trim();
  }
  if (!meta.titulo) throw new Error(`${arquivo}: falta titulo`);
  return { meta, corpo: bruto.slice(m[0].length) };
}

// Troca os blocos ::: por HTML. Linhas em branco em volta deixam o marked
// tratar o miolo como Markdown.
function blocos(corpo, arquivo) {
  const saida = [];
  let aberto = null; // 'pergunta' | 'resposta' | outro
  let n = 0;
  const ROTULO = { tente: 'Antes de ler, tente', cuidado: 'Erro comum', caderno: 'Para o caderno', resumo: 'Resumo' };
  for (const linha of corpo.split('\n')) {
    const m = linha.match(/^:::\s*(\w*)\s*$/);
    if (!m) { saida.push(linha); continue; }
    const tipo = m[1];
    if (tipo === 'pergunta') {
      if (aberto) throw new Error(`${arquivo}: ::: pergunta dentro de ${aberto}`);
      n++;
      saida.push(`<div class="pergunta"><div class="rotulo">Autoteste ${n}</div>`, '');
      aberto = 'pergunta';
    } else if (tipo === 'resposta') {
      if (aberto !== 'pergunta') throw new Error(`${arquivo}: ::: resposta sem pergunta`);
      saida.push('', '<details class="resposta"><summary>Ver resposta (tente antes, de preferência no papel)</summary>', '');
      aberto = 'resposta';
    } else if (tipo === '') {
      if (aberto === 'resposta') saida.push('', '</details></div>', '');
      else if (aberto === 'pergunta') throw new Error(`${arquivo}: pergunta sem resposta`);
      else if (aberto) saida.push('', '</aside>', '');
      else throw new Error(`${arquivo}: ::: fechando nada`);
      aberto = null;
    } else if (ROTULO[tipo]) {
      if (aberto) throw new Error(`${arquivo}: bloco ${tipo} dentro de ${aberto}`);
      saida.push(`<aside class="caixa ${tipo}"><div class="rotulo">${ROTULO[tipo]}</div>`, '');
      aberto = tipo;
    } else throw new Error(`${arquivo}: bloco desconhecido ${tipo}`);
  }
  if (aberto) throw new Error(`${arquivo}: bloco ${aberto} não fechado`);
  return { md: saida.join('\n'), perguntas: n };
}

function moldura({ titulo, profundidade, migalhas, corpo, chaveNotas }) {
  const sobe = '../'.repeat(profundidade);
  const trilha = migalhas.map(([t, h]) => (h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`)).join(' <span class="sep">›</span> ');
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(titulo)} · Estudo livre</title>
<link rel="stylesheet" href="${sobe}../estilo.css">
<link rel="stylesheet" href="${sobe}estudo.css">
</head>
<body class="estudo"${chaveNotas ? ` data-notas="${esc(chaveNotas)}"` : ''}>
<nav class="migalhas">${trilha}</nav>
<main>
${corpo}
</main>
<script src="${sobe}estudo.js"></script>
</body>
</html>
`;
}

function caixaNotas() {
  return `<section class="notas">
<h2>Com as minhas palavras</h2>
<p class="dica-notas">Escreva aqui (ou no caderno) o que você entendeu, sem copiar do texto. Fica salvo só neste aparelho; a página <a href="../notas.html">Minhas anotações</a> junta tudo e deixa baixar.</p>
<textarea rows="7" placeholder="O que é, para que serve, um exemplo meu, onde eu errei…"></textarea>
<p class="salvo" aria-live="polite"></p>
</section>`;
}

function gerar() {
  const todas = [];
  for (const mat of MATERIAS) {
    const dir = path.join(FONTE, mat.id);
    const arquivos = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /^\d\d-.*\.md$/.test(f)).sort() : [];
    const paginas = arquivos.map((f) => {
      const { meta, corpo } = lerFonte(path.join(dir, f));
      const { md, perguntas } = blocos(corpo, f);
      return { arquivo: f, slug: f.replace(/^\d\d-/, '').replace(/\.md$/, ''), meta, html: marked.parse(md), perguntas };
    });
    const outDir = path.join(SAIDA, mat.id);
    fs.mkdirSync(outDir, { recursive: true });
    for (const velho of fs.readdirSync(outDir)) if (velho.endsWith('.html')) fs.unlinkSync(path.join(outDir, velho));

    paginas.forEach((p, i) => {
      const ant = paginas[i - 1];
      const prox = paginas[i + 1];
      const corpo = `<article>
<p class="materia-tag">${esc(mat.nome)}${p.meta.parte ? ` · ${esc(p.meta.parte)}` : ''}</p>
<h1>${esc(p.meta.titulo)}</h1>
${p.meta.material ? `<p class="material"><strong>No material:</strong> ${esc(p.meta.material)}</p>` : ''}
${p.html}
</article>
${caixaNotas()}
<nav class="vizinhos">
${ant ? `<a class="ant" href="${ant.slug}.html">← ${esc(ant.meta.titulo)}</a>` : '<span></span>'}
<a class="cima" href="index.html">${esc(mat.nome)}</a>
${prox ? `<a class="prox" href="${prox.slug}.html">${esc(prox.meta.titulo)} →</a>` : '<span></span>'}
</nav>`;
      fs.writeFileSync(path.join(outDir, `${p.slug}.html`), moldura({
        titulo: p.meta.titulo, profundidade: 1,
        migalhas: [['Estudo livre', '../index.html'], [mat.nome, 'index.html']],
        corpo, chaveNotas: `${mat.id}/${p.slug}`,
      }));
      todas.push({ chave: `${mat.id}/${p.slug}`, titulo: p.meta.titulo, materia: mat.nome, href: `${mat.id}/${p.slug}.html` });
    });

    // índice da matéria, agrupado por parte
    const grupos = [];
    for (const p of paginas) {
      const g = p.meta.parte || '';
      if (!grupos.length || grupos.at(-1).nome !== g) grupos.push({ nome: g, itens: [] });
      grupos.at(-1).itens.push(p);
    }
    const lista = grupos.map((g) => `${g.nome ? `<h2>${esc(g.nome)}</h2>` : ''}
<ol class="paginas">
${g.itens.map((p) => `<li><a href="${p.slug}.html">${esc(p.meta.titulo)}</a></li>`).join('\n')}
</ol>`).join('\n');
    const idx = `<h1>${esc(mat.nome)} <span class="codigo">${esc(mat.codigo)}</span></h1>
<p>${esc(mat.resumo)}</p>
<p class="aviso-mapa">Escolha uma página só. Ela se basta; não precisa ter visto as outras do dia.</p>
${lista || '<p>Em breve.</p>'}
<details class="ementa"><summary>Ementa oficial</summary>
<p>${esc(mat.ementaTexto)}</p>
<ul>${mat.ementas.map(([t, u]) => `<li><a href="${u}" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>
<p class="pequeno">Fichas publicadas pelo Departamento de Informática em 2021. Confira no início de 2027.1 se o professor mudou algo no plano de ensino.</p>
</details>`;
    fs.writeFileSync(path.join(outDir, 'index.html'), moldura({
      titulo: mat.nome, profundidade: 1, migalhas: [['Estudo livre', '../index.html'], [mat.nome, null]], corpo: idx,
    }));
    mat.total = paginas.length;
  }

  const inicio = `<h1>Estudo livre</h1>
<p>Todas as matérias, abertas, para quando der vontade. Cada página explica um assunto do zero, com exemplos e perguntas de autoteste com a resposta escondida.</p>
<p class="aviso-mapa">Isto é o mapa inteiro. Não é uma lista de tarefas: abra uma página, estude, escreva com as suas palavras e feche.</p>
<div class="materias">
${MATERIAS.map((m) => `<a class="materia" href="${m.id}/index.html"><strong>${esc(m.nome)}</strong><span>${esc(m.resumo)}</span></a>`).join('\n')}
</div>
<p><a href="notas.html">Minhas anotações</a> · <a href="../index.html">Voltar para a trilha com enigmas</a></p>
<details class="ementa"><summary>Como usar uma página</summary>
<ol>
<li>Leia até a primeira pergunta e tente responder no papel antes de abrir a resposta.</li>
<li>Errou? Ótimo, é aí que fixa. Releia só o trecho do erro.</li>
<li>No fim, escreva com as suas palavras na caixa "Com as minhas palavras" ou no caderno.</li>
</ol>
<p class="pequeno">Por que assim: tentar lembrar a resposta (prática de recuperação) fixa mais do que reler. Meta-análise: Adesope, Trevisan e Sundararajan (2017), <a href="https://doi.org/10.3102/0034654316689306" rel="noopener">Review of Educational Research 87(3)</a>. Explicar com as próprias palavras (autoexplicação) também ajuda, com efeito moderado (g ≈ 0,55 em 64 estudos): Bisra et al. (2018), <a href="https://doi.org/10.1007/s10648-018-9434-x" rel="noopener">Educational Psychology Review 30</a>, meta-análise.</p>
</details>`;
  fs.writeFileSync(path.join(SAIDA, 'index.html'), moldura({ titulo: 'Início', profundidade: 0, migalhas: [['Trilha', '../index.html'], ['Estudo livre', null]], corpo: inicio }));

  const notas = `<h1>Minhas anotações</h1>
<p>Tudo o que você escreveu nas caixas "Com as minhas palavras", neste aparelho.</p>
<p><button class="botao" id="baixar">Baixar como .txt</button></p>
<div id="lista-notas"></div>
<script>window.PAGINAS = ${JSON.stringify(todas)};</script>`;
  fs.writeFileSync(path.join(SAIDA, 'notas.html'), moldura({ titulo: 'Minhas anotações', profundidade: 0, migalhas: [['Estudo livre', 'index.html'], ['Minhas anotações', null]], corpo: notas }));

  console.log(MATERIAS.map((m) => `${m.nome}: ${m.total} páginas`).join('\n'));
}

gerar();
