/* Trilha: motor do site.
   - O nível atual é um JSON. O primeiro fica aberto em niveis/inicio.json.
   - Cada nível seguinte fica cifrado (AES-GCM) com uma chave derivada (PBKDF2)
     da resposta do enigma anterior. O nome do arquivo também sai da chave,
     então não existe lista de níveis em lugar nenhum.
   - Respostas e gabaritos do nível vêm só embaralhados (não é segurança, é
     para não bater o olho sem querer).
   - O progresso fica só neste aparelho (localStorage). Em outro aparelho,
     basta digitar a chave. */
(() => {
  'use strict';

  const SAL = 'trilha-bcc/v1';
  const ITERACOES = 250000;
  const GUARDA = 'trilha:v1';

  // ---------- utilidades ----------
  const $ = (sel) => document.querySelector(sel);
  const el = (tag, attrs = {}, html) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    }
    if (html !== undefined) e.innerHTML = html;
    return e;
  };
  const normalizarChave = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toUpperCase().replace(/[^A-Z0-9]/g, '');
  const desembaralhar = (s) => {
    const b = atob(s);
    const u = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i) ^ 0x5a;
    return JSON.parse(new TextDecoder().decode(u));
  };
  const numero = (s) => {
    let t = String(s).trim().replace(/\s/g, '').replace(/[−–]/g, '-');
    if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, ''); // 1.000.000
    t = t.replace(',', '.');
    return t === '' ? NaN : Number(t);
  };
  const bate = (dado, esperado) => {
    const opcoes = Array.isArray(esperado) ? esperado : [esperado];
    return opcoes.some((e) => typeof e === 'number'
      ? [numero(dado), Number(String(dado).trim().replace(/\s/g, '').replace(/[−–]/g, '-').replace(',', '.'))].some((v) => Math.abs(v - e) < 1e-9)
      : normalizarChave(dado) === normalizarChave(String(e)));
  };

  // ---------- estado (só neste aparelho) ----------
  const carregarEstado = () => {
    try { return JSON.parse(localStorage.getItem(GUARDA)) || {}; } catch { return {}; }
  };
  let estado = Object.assign({ chaves: [], niveis: {} }, carregarEstado());
  const salvar = () => { try { localStorage.setItem(GUARDA, JSON.stringify(estado)); } catch {} };
  const doNivel = (id) => {
    const n = estado.niveis[id] || (estado.niveis[id] = {});
    const base = { tentativas: {}, respostas: {}, dicas: {}, gabaritos: {}, enigma: 0, dicasEnigma: 0, pos: 0 };
    for (const [k, v] of Object.entries(base)) if (n[k] === undefined) n[k] = v;
    return n;
  };

  // ---------- cifra ----------
  async function derivar(chave) {
    const enc = new TextEncoder();
    const base = await crypto.subtle.importKey('raw', enc.encode(normalizarChave(chave)), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits(
      { name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(SAL), iterations: ITERACOES }, base, 384));
    const k = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['decrypt']);
    const id = Array.from(bits.slice(32), (b) => b.toString(16).padStart(2, '0')).join('');
    return { k, id };
  }
  async function abrirComChave(chave) {
    const { k, id } = await derivar(chave);
    let r;
    try { r = await fetch(`niveis/${id}.bin`, { cache: 'no-cache' }); } catch { return { erro: 'rede' }; }
    if (!r.ok) return { erro: 'chave' };
    const buf = new Uint8Array(await r.arrayBuffer());
    try {
      const claro = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, k, buf.slice(12));
      return { nivel: JSON.parse(new TextDecoder().decode(claro)) };
    } catch { return { erro: 'chave' }; }
  }

  // ---------- montagem da página (uma página só, rolando) ----------
  let nivel = null;
  let secoes = [];
  const st = () => doNivel(nivel.id);
  const minimoFeito = () => nivel.minimo.every((ex) => (st().tentativas[ex.id] || 0) > 0);
  const resolvido = () => !!st().resolvido;

  function esforco() {
    const s = st();
    const total = Object.values(s.tentativas).reduce((a, b) => a + b, 0) + s.enigma;
    $('#esforco').textContent = total === 0 ? '' : `${total} ${total === 1 ? 'tentativa' : 'tentativas'} neste nível`;
  }

  function montarSecoes() {
    if (nivel.tipo === 'aguardando') {
      secoes = [{ id: 's-aguardando', partes: [renderAguardando] }];
      return;
    }
    secoes = [
      { id: 's-gancho', nome: 'Gancho', partes: [renderGancho] },
      { id: 's-explicacao', nome: 'Explicação', titulo: 'Explicação', partes: nivel.explicacao.map((b, i) => renderBloco(b, i)) },
      { id: 's-minimo', nome: 'Mínimo', titulo: 'Mínimo', sub: 'Isto conta como nível cumprido.', partes: nivel.minimo.map((ex, i) => renderExercicio(ex, i, 'Mínimo', nivel.minimo.length)) },
      { id: 's-enigma', nome: 'Enigma', partes: [renderEnigma] },
      { id: 's-caixinha', nome: 'Caixinha', partes: [renderCaixinha], visivel: resolvido },
      { id: 's-extras', nome: 'Extras', titulo: 'Extras', sub: 'Opcionais. Para quando o Mínimo já estiver feito.', partes: nivel.extras.map((ex, i) => renderExercicio(ex, i, 'Extra', nivel.extras.length)) },
    ];
  }

  function renderSecao(sec) {
    const velha = document.getElementById(sec.id);
    const nova = el('section', { id: sec.id, class: 'secao' });
    if (sec.visivel && !sec.visivel()) nova.hidden = true;
    else {
      if (sec.titulo) nova.append(el('h2', { class: 'titulo-secao' }, sec.titulo));
      if (sec.sub) nova.append(el('p', { class: 'sub-secao' }, sec.sub));
      sec.partes.forEach((r) => { const c = el('article', { class: 'cartao' }); r(c); nova.append(c); });
    }
    if (velha) velha.replaceWith(nova); else $('#tela').append(nova);
  }

  function renderPagina() {
    $('#tela').innerHTML = '';
    secoes.forEach(renderSecao);
    renderAbas(); esforco();
  }

  function atualizar(...ids) {
    secoes.filter((sec) => ids.includes(sec.id)).forEach(renderSecao);
    renderAbas(); esforco();
  }

  function rolarPara(id) {
    const e = document.getElementById(id);
    if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderAbas() {
    const abas = $('#abas');
    abas.innerHTML = '';
    secoes.forEach((sec) => {
      if (!sec.nome || (sec.visivel && !sec.visivel())) return;
      abas.append(el('button', { type: 'button', onclick: () => rolarPara(sec.id) }, sec.nome));
    });
  }

  // ---------- telas ----------
  function renderGancho(tela) {
    const g = nivel.gancho;
    tela.append(el('div', { class: 'rotulo' }, nivel.materia), el('h1', {}, g.titulo), el('div', {}, g.html));
    if (g.prever) {
      const d = el('details', { class: 'prever' });
      d.append(el('summary', {}, g.prever.pergunta + ' <span class="contador">(pense, depois toque)</span>'), el('div', {}, g.prever.revelar));
      tela.append(d);
    }
    if (g.jogo) tela.append(jogoAdivinhar(g.jogo.max));
    if (g.depois) tela.append(el('div', {}, g.depois));
  }

  function jogoAdivinhar(max) {
    const caixa = el('div', { class: 'jogo' });
    let lo, hi, n;
    const inicio = () => {
      caixa.innerHTML = '';
      caixa.append(el('p', {}, `Pense num número inteiro de 1 a ${max.toLocaleString('pt-BR')} e anote no caderno.`),
        el('button', { type: 'button', class: 'botao', onclick: () => { lo = 1; hi = max; n = 0; pergunta(); } }, 'Pensei'));
    };
    const pergunta = () => {
      caixa.innerHTML = '';
      if (lo >= hi) {
        caixa.append(el('p', { class: 'pergunta' }, `Seu número é <strong>${lo.toLocaleString('pt-BR')}</strong>.`),
          el('p', { class: 'contador' }, `Usei ${n} ${n === 1 ? 'pergunta' : 'perguntas'}. Por que nunca passa de um certo número? É o que este nível responde.`),
          el('button', { type: 'button', class: 'botao secundario', onclick: inicio }, 'Jogar de novo'));
        return;
      }
      const meio = Math.floor((lo + hi) / 2);
      const linha = el('div', { class: 'linha' });
      linha.append(
        el('button', { type: 'button', class: 'botao', onclick: () => { n++; lo = meio + 1; pergunta(); } }, 'Sim'),
        el('button', { type: 'button', class: 'botao secundario', onclick: () => { n++; hi = meio; pergunta(); } }, 'Não'));
      caixa.append(el('p', { class: 'contador' }, `Pergunta ${n + 1}`),
        el('p', { class: 'pergunta' }, `Seu número é <strong>maior que ${meio.toLocaleString('pt-BR')}</strong>?`), linha);
    };
    inicio();
    return caixa;
  }

  function renderBloco(b, i) {
    return (tela) => {
      tela.append(el('div', { class: 'rotulo' }, `Explicação · passo ${i + 1}`), el('h2', {}, b.titulo), el('div', {}, b.html));
      if (b.prever) {
        const d = el('details', { class: 'prever' });
        d.append(el('summary', {}, b.prever.pergunta + ' <span class="contador">(pense, depois toque)</span>'), el('div', {}, b.prever.revelar));
        tela.append(d);
      }
      if (b.depois) tela.append(el('div', {}, b.depois));
    };
  }

  function renderExercicio(ex, i, nome, total) {
    return (tela) => {
      const s = st();
      const segredo = desembaralhar(ex.segredo);
      tela.append(el('div', { class: 'rotulo' }, `${nome} ${i + 1} de ${total}`), el('h2', {}, ex.titulo), el('div', {}, ex.html),
        el('p', { class: 'caderno' }, ex.caderno ? 'Faça no caderno, à mão. Quando terminar, marque abaixo.' : 'Resolva no caderno e digite só o resultado.'));

      const retorno = el('div', { 'aria-live': 'polite' });
      const areaDicas = el('div', { class: 'dicas' });
      const areaGab = el('div');

      const mostrarGabarito = () => {
        areaGab.innerHTML = '';
        const g = el('div', { class: 'gabarito' });
        g.append(el('h3', {}, 'Gabarito comentado'), el('div', {}, segredo.gabarito));
        if (segredo.erros && segredo.erros.length) {
          g.append(el('h3', {}, 'Erros mais comuns'));
          segredo.erros.forEach((e) => g.append(el('div', { class: 'erro-comum' }, e)));
        }
        areaGab.append(g);
      };
      const botaoGabarito = () => {
        if (s.gabaritos[ex.id]) { mostrarGabarito(); return; }
        areaGab.innerHTML = '';
        areaGab.append(el('p', { class: 'contador' }, 'Quer tentar de novo antes? O gabarito espera.'),
          el('button', { type: 'button', class: 'botao secundario', onclick: () => { s.gabaritos[ex.id] = true; salvar(); mostrarGabarito(); } }, 'Ver gabarito comentado'));
      };
      const renderDicas = () => {
        areaDicas.innerHTML = '';
        const usadas = s.dicas[ex.id] || 0;
        if (usadas) areaDicas.append(el('h3', {}, 'Dicas'));
        ex.dicas.slice(0, usadas).forEach((d, k) => areaDicas.append(el('div', { class: 'dica' }, `<strong>Dica ${k + 1}.</strong> ${d}`)));
        if ((s.tentativas[ex.id] || 0) > 0 && usadas < ex.dicas.length && !s.gabaritos[ex.id]) {
          areaDicas.append(el('button', { type: 'button', class: 'botao secundario', onclick: () => { s.dicas[ex.id] = usadas + 1; salvar(); renderDicas(); } }, `Pedir dica ${usadas + 1}`));
        }
      };
      const posTentativa = (certo, faltam) => {
        retorno.innerHTML = '';
        if (ex.caderno) {
          retorno.append(el('div', { class: 'retorno certo' }, 'Registrado. Agora compare a sua prova com o gabarito, linha por linha.'));
        } else if (certo) {
          retorno.append(el('div', { class: 'retorno certo' }, 'Bate com o gabarito. Leia o comentário mesmo assim: os erros comuns às vezes acertam por acaso.'));
        } else {
          retorno.append(el('div', { class: 'retorno ainda' }, `Ainda não bate${faltam.length > 1 || (ex.campos && ex.campos.length > 1) ? ' em: ' + faltam.join(', ') : ''}. A tentativa conta do mesmo jeito.`));
        }
        if (ex.caderno || certo) { s.gabaritos[ex.id] = true; salvar(); mostrarGabarito(); } else botaoGabarito();
        renderDicas(); esforco();
        const cartaoEnigma = document.querySelector('#s-enigma article');
        if (cartaoEnigma && cartaoEnigma.dataset.aberto !== String(minimoFeito())) atualizar('s-enigma');
      };

      if (ex.caderno) {
        tela.append(el('button', { type: 'button', class: 'botao', onclick: () => {
          s.tentativas[ex.id] = (s.tentativas[ex.id] || 0) + 1; salvar(); posTentativa(true, []);
        } }, 'Fiz no caderno'));
      } else {
        const form = el('form', { class: 'campos' });
        const inputs = ex.campos.map((c, k) => {
          const id = `c-${ex.id}-${k}`;
          const box = el('div', { class: 'campo' });
          const inp = el('input', { id, inputmode: c.texto ? 'text' : 'decimal', autocomplete: 'off', spellcheck: 'false' });
          inp.value = (s.respostas[ex.id] || [])[k] || '';
          box.append(el('label', { for: id }, c.rotulo), inp);
          form.append(box);
          return inp;
        });
        form.append(el('button', {}, 'Enviar tentativa'));
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          if (inputs.every((x) => x.value.trim() === '')) return;
          s.tentativas[ex.id] = (s.tentativas[ex.id] || 0) + 1;
          s.respostas[ex.id] = inputs.map((x) => x.value);
          const faltam = ex.campos.filter((c, k) => !bate(inputs[k].value, segredo.respostas[k])).map((c) => c.curto || c.rotulo);
          salvar();
          posTentativa(faltam.length === 0, faltam);
        });
        tela.append(form);
      }
      tela.append(retorno, areaDicas, areaGab);
      if ((s.tentativas[ex.id] || 0) > 0) {
        if (s.gabaritos[ex.id]) mostrarGabarito(); else botaoGabarito();
      }
      renderDicas();
    };
  }

  function renderEnigma(tela) {
    const s = st();
    const e = nivel.enigma;
    tela.append(el('div', { class: 'rotulo' }, 'Enigma'), el('h2', {}, e.titulo), el('div', {}, e.html));
    if (e.itens) {
      const ol = el('ol');
      e.itens.forEach((it) => ol.append(el('li', {}, it)));
      tela.append(ol);
    }
    if (e.depois) tela.append(el('div', {}, e.depois));
    if (resolvido()) {
      tela.append(el('div', { class: 'retorno certo' }, `Resolvido. A chave foi <strong>${s.resolvido}</strong>. Anote no caderno: é ela que abre o próximo nível em qualquer aparelho.`),
        el('button', { type: 'button', class: 'botao', onclick: () => rolarPara('s-caixinha') }, 'Ver a caixinha surpresa'));
      return;
    }
    tela.dataset.aberto = String(minimoFeito());
    if (!minimoFeito()) {
      tela.append(el('p', { class: 'caderno' }, 'O campo da chave aparece quando você tiver enviado uma tentativa em cada exercício do Mínimo. Pode ir pensando nos números desde já.'));
      return;
    }
    const form = el('form', { class: 'campos' });
    const inp = el('input', { id: 'chave-enigma', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false' });
    const box = el('div', { class: 'campo' });
    box.append(el('label', { for: 'chave-enigma' }, 'Chave'), inp);
    const botao = el('button', {}, 'Testar a chave');
    form.append(box, botao);
    const retorno = el('div', { 'aria-live': 'polite' });
    const areaDicas = el('div', { class: 'dicas' });
    const renderDicas = () => {
      areaDicas.innerHTML = '';
      if (s.dicasEnigma) areaDicas.append(el('h3', {}, 'Dicas'));
      e.dicas.slice(0, s.dicasEnigma).forEach((d, k) => areaDicas.append(el('div', { class: 'dica' }, `<strong>Dica ${k + 1}.</strong> ${d}`)));
      if (s.enigma > 0 && s.dicasEnigma < e.dicas.length) {
        areaDicas.append(el('button', { type: 'button', class: 'botao secundario', onclick: () => { s.dicasEnigma++; salvar(); renderDicas(); } }, `Pedir dica ${s.dicasEnigma + 1}`));
      }
    };
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const chave = normalizarChave(inp.value);
      if (!chave) return;
      botao.disabled = true; botao.textContent = 'Testando…';
      const r = await abrirComChave(chave);
      botao.disabled = false; botao.textContent = 'Testar a chave';
      retorno.innerHTML = '';
      if (r.erro === 'rede') {
        retorno.append(el('div', { class: 'retorno ainda' }, 'Sem conexão agora. Tente de novo quando a internet voltar (não contei como tentativa).'));
        return;
      }
      if (r.erro) {
        s.enigma++; salvar(); esforco();
        retorno.append(el('div', { class: 'retorno ainda' }, `Essa chave não abriu nada. Tentativa ${s.enigma} do enigma. Confira um número de cada vez no caderno.`));
        renderDicas();
        return;
      }
      s.enigma++;
      s.resolvido = chave;
      registrarChave(chave, r.nivel);
      if (!estado.atual) estado.atual = 'INICIO';
      salvar();
      atualizar('s-enigma', 's-caixinha');
      rolarPara('s-caixinha');
    });
    tela.append(form, retorno, areaDicas);
    renderDicas();
  }

  function renderCaixinha(tela) {
    const s = st();
    const caixinhas = desembaralhar(nivel.caixinhas);
    if (s.caixinha === undefined) {
      const ultima = estado.ultimaCaixinhaTema;
      let opcoes = caixinhas.map((c, i) => i).filter((i) => caixinhas[i].tema !== ultima);
      if (!opcoes.length) opcoes = caixinhas.map((c, i) => i);
      s.caixinha = opcoes[Math.floor(Math.random() * opcoes.length)];
      estado.ultimaCaixinhaTema = caixinhas[s.caixinha].tema;
      salvar();
    }
    const c = caixinhas[s.caixinha];
    tela.append(el('div', { class: 'rotulo' }, 'Nível cumprido'),
      el('h2', {}, 'Caixinha surpresa'),
      el('p', { class: 'contador' }, `Sorteada entre os seus interesses. Desta vez: ${c.tema} · ${c.formato}.`));
    const cx = el('div', { class: 'caixinha' });
    cx.append(el('h2', {}, c.titulo), el('div', {}, c.html));
    tela.append(cx);
    const prox = estado.chaves.find((k) => k.chave === s.resolvido);
    if (prox) {
      tela.append(el('p', {}, ''), el('button', { type: 'button', class: 'botao', onclick: () => abrirSalvo(prox.chave) }, `Abrir o ${prox.titulo}`));
    }
  }

  function renderAguardando(tela) {
    tela.append(el('div', { class: 'rotulo' }, nivel.materia || ''), el('h1', {}, nivel.titulo), el('div', {}, nivel.html));
  }

  // ---------- abrir níveis ----------
  function registrarChave(chave, niv) {
    if (!estado.chaves.some((k) => k.chave === chave)) estado.chaves.push({ chave, titulo: niv.titulo });
    else estado.chaves.find((k) => k.chave === chave).titulo = niv.titulo;
    salvar();
  }

  function mostrar(niv) {
    nivel = niv;
    montarSecoes();
    $('#titulo-nivel').textContent = nivel.titulo;
    document.title = `Trilha · ${nivel.titulo}`;
    renderPagina();
    window.scrollTo({ top: 0 });
    renderAnteriores();
  }

  async function abrirInicio() {
    const r = await fetch('niveis/inicio.json', { cache: 'no-cache' });
    const niv = await r.json();
    mostrar(niv);
  }

  async function abrirSalvo(chave) {
    $('#tela').innerHTML = '<p class="carregando">Abrindo…</p>';
    const r = await abrirComChave(chave);
    if (r.nivel) { estado.atual = chave; salvar(); mostrar(r.nivel); return true; }
    return false;
  }

  function renderAnteriores() {
    const box = $('#anteriores');
    box.innerHTML = '';
    if (!estado.chaves.length) return;
    box.append(el('p', {}, 'Níveis que você já abriu neste aparelho:'));
    const itens = [{ titulo: 'Nível 1', abrir: () => { estado.atual = 'INICIO'; salvar(); abrirInicio(); } }]
      .concat(estado.chaves.map((k) => ({ titulo: k.titulo, abrir: () => abrirSalvo(k.chave) })));
    itens.forEach((it) => {
      if (it.titulo === nivel.titulo) return;
      box.append(el('button', { type: 'button', onclick: it.abrir }, it.titulo), el('br'));
    });
  }

  $('#form-chave').addEventListener('submit', async (e) => {
    e.preventDefault();
    const chave = normalizarChave($('#campo-chave').value);
    const msg = $('#msg-chave');
    if (!chave) return;
    msg.textContent = 'Testando…';
    const r = await abrirComChave(chave);
    if (r.nivel) {
      registrarChave(chave, r.nivel);
      estado.atual = chave; salvar();
      msg.textContent = '';
      $('#campo-chave').value = '';
      mostrar(r.nivel);
    } else {
      msg.textContent = r.erro === 'rede' ? 'Sem conexão agora.' : 'Essa chave não abre nenhum nível.';
    }
  });

  // ---------- partida ----------
  (async () => {
    if (!window.crypto || !crypto.subtle) {
      $('#tela').innerHTML = '<p>Este navegador não tem a criptografia necessária. Abra o site pelo endereço https.</p>';
      return;
    }
    const atual = estado.atual || (estado.chaves.length ? estado.chaves[estado.chaves.length - 1].chave : null);
    if (atual && atual !== 'INICIO' && await abrirSalvo(atual)) return;
    await abrirInicio();
  })();
})();
