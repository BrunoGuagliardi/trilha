// Estudo livre: guarda as anotações de cada página no navegador.
(function () {
  'use strict';
  var PREFIXO = 'trilha-estudo-notas:';
  var ler = function (k) { try { return localStorage.getItem(PREFIXO + k) || ''; } catch (e) { return ''; } };
  var gravar = function (k, v) {
    try { if (v.trim()) localStorage.setItem(PREFIXO + k, v); else localStorage.removeItem(PREFIXO + k); return true; } catch (e) { return false; }
  };

  var chave = document.body.getAttribute('data-notas');
  var area = document.querySelector('.notas textarea');
  if (chave && area) {
    var aviso = document.querySelector('.notas .salvo');
    area.value = ler(chave);
    var t;
    area.addEventListener('input', function () {
      clearTimeout(t);
      t = setTimeout(function () {
        aviso.textContent = gravar(chave, area.value) ? 'Salvo neste aparelho.' : 'Não consegui salvar (navegador sem armazenamento). Use o caderno.';
      }, 400);
    });
  }

  var lista = document.getElementById('lista-notas');
  if (lista && window.PAGINAS) {
    var achadas = window.PAGINAS.map(function (p) { return { p: p, texto: ler(p.chave) }; }).filter(function (x) { return x.texto.trim(); });
    if (!achadas.length) lista.innerHTML = '<p class="aviso-mapa">Nada escrito ainda neste aparelho.</p>';
    achadas.forEach(function (x) {
      var d = document.createElement('div');
      d.className = 'nota-salva';
      var h = document.createElement('h3');
      var a = document.createElement('a');
      a.href = x.p.href; a.textContent = x.p.materia + ' · ' + x.p.titulo;
      h.appendChild(a);
      var t = document.createElement('p');
      t.textContent = x.texto;
      d.appendChild(h); d.appendChild(t);
      lista.appendChild(d);
    });
    var botao = document.getElementById('baixar');
    botao.disabled = !achadas.length;
    botao.addEventListener('click', function () {
      var txt = achadas.map(function (x) { return '## ' + x.p.materia + ' · ' + x.p.titulo + '\n\n' + x.texto.trim() + '\n'; }).join('\n');
      var url = URL.createObjectURL(new Blob([txt], { type: 'text/plain;charset=utf-8' }));
      var link = document.createElement('a');
      link.href = url; link.download = 'minhas-anotacoes.txt';
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });
  }
})();
