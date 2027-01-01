// carteira.js - versao corrigida (sem travar o site)
(function () {
  if (window.__carteiraCarregada) return;
  window.__carteiraCarregada = true;

  // ---------- estilo ----------
  var estilo = document.createElement('style');
  estilo.textContent =
    '#badge-moedas{position:fixed;top:14px;right:170px;z-index:9999;' +
    'background:#1c1c22;color:#ffd54a;border:1px solid #ffd54a55;' +
    'border-radius:999px;padding:6px 14px;font-weight:700;font-size:14px;' +
    'cursor:pointer;font-family:inherit;box-shadow:0 2px 10px rgba(0,0,0,.4)}' +
    '#badge-moedas:hover{background:#26262f}' +
    '@media(max-width:700px){#badge-moedas{right:120px;font-size:12px;padding:5px 10px}}';
  document.head.appendChild(estilo);

  // ---------- badge de moedas ----------
  var badge = document.createElement('button');
  badge.id = 'badge-moedas';
  badge.type = 'button';
  badge.textContent = '🪙 ...';
  badge.title = 'Abrir carteira';
  document.body.appendChild(badge);

  badge.addEventListener('click', function () {
    var itens = document.querySelectorAll('a,button,li,div,span');
    for (var i = 0; i < itens.length; i++) {
      if ((itens[i].textContent || '').trim() === 'Carteira') {
        itens[i].click();
        return;
      }
    }
  });

  // le o saldo que ja esta na tela (nao consulta o banco)
  function lerSaldoDaTela() {
    var direto = document.querySelector(
      '[data-saldo], #saldo, .saldo, #moedas, .moedas, #saldo-moedas'
    );
    if (direto) {
      var n = (direto.textContent || '').match(/[\d.,]+/);
      if (n) return n[0];
    }
    var textos = document.querySelectorAll('div,span,p,td,strong,b');
    for (var i = 0; i < textos.length; i++) {
      var t = (textos[i].textContent || '').trim();
      if (/^(saldo|moedas|coins)$/i.test(t)) {
        var pai = textos[i].parentElement;
        if (pai) {
          var m = (pai.textContent || '').match(/[\d]{1,3}(?:[.,]\d{3})*(?:[.,]\d+)?/);
          if (m) return m[0];
        }
      }
    }
    return null;
  }

  var ultimoTexto = '';
  function atualizarBadge() {
    var saldo = lerSaldoDaTela();
    var texto = '🪙 ' + (saldo || '0');
    if (texto !== ultimoTexto) {
      ultimoTexto = texto;
      badge.textContent = texto;
    }
  }
  atualizarBadge();
  setInterval(atualizarBadge, 3000);

  // ---------- idioma dentro de Configuracoes ----------
  // NAO move o seletor original (era isso que travava).
  // Esconde o do topo e cria uma copia dentro de Configuracoes.
  function acharSeletorIdioma() {
    var selects = document.querySelectorAll('select');
    for (var i = 0; i < selects.length; i++) {
      var txt = (selects[i].textContent || '').toUpperCase();
      if (txt.indexOf('PT') !== -1 && txt.indexOf('EN') !== -1) return selects[i];
    }
    return null;
  }

  var original = acharSeletorIdioma();
  if (original) original.style.display = 'none';

  document.addEventListener('click', function () {
    setTimeout(function () {
      if (document.getElementById('idioma-config')) return;
      if (!original) original = acharSeletorIdioma();
      if (!original) return;

      var titulos = document.querySelectorAll('h1,h2,h3,div,span');
      var destino = null;
      for (var i = 0; i < titulos.length; i++) {
        if ((titulos[i].textContent || '').trim() === 'Configurações' &&
            titulos[i].offsetParent !== null) {
          destino = titulos[i].parentElement;
          break;
        }
      }
      if (!destino) return;

      var caixa = document.createElement('div');
      caixa.id = 'idioma-config';
      caixa.style.cssText = 'margin:16px 0;display:flex;align-items:center;gap:10px';

      var rotulo = document.createElement('label');
      rotulo.textContent = 'Idioma / Language:';
      rotulo.style.fontWeight = '600';

      var copia = document.createElement('select');
      copia.innerHTML = original.innerHTML;
      copia.value = original.value;
      copia.style.cssText = 'padding:6px 10px;border-radius:8px';

      copia.addEventListener('change', function () {
        original.value = copia.value;
        original.dispatchEvent(new Event('change', { bubbles: true }));
      });

      caixa.appendChild(rotulo);
      caixa.appendChild(copia);
      destino.appendChild(caixa);
    }, 300);
  });
})();