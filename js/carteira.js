// carteira.js v28 - moeda grande + idioma em Configuracoes
(function () {
  if (window.__carteiraCarregada) return;
  window.__carteiraCarregada = true;

  var estilo = document.createElement('style');
  estilo.textContent =
    '#badge-moedas{position:fixed;top:10px;right:24px;z-index:99999;' +
    'background:linear-gradient(180deg,#2a2a33,#17171d);color:#ffd54a;' +
    'border:2px solid #ffd54a;border-radius:999px;padding:10px 22px;' +
    'font-weight:800;font-size:22px;cursor:pointer;font-family:inherit;' +
    'box-shadow:0 4px 16px rgba(0,0,0,.5);letter-spacing:.5px}' +
    '#badge-moedas:hover{transform:scale(1.04)}' +
    '@media(max-width:700px){#badge-moedas{font-size:16px;padding:7px 14px;right:12px}}';
  document.head.appendChild(estilo);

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

  function lerSaldo() {
    var todos = document.querySelectorAll('div,span,p,strong,b,h1,h2,h3');
    for (var i = 0; i < todos.length; i++) {
      if ((todos[i].textContent || '').trim() === 'Moedas') {
        var el = todos[i];
        for (var nivel = 0; nivel < 4 && el; nivel++) {
          el = el.parentElement;
          if (!el) break;
          var nums = (el.textContent || '').match(/\d{1,3}(?:\.\d{3})+|\d+/g);
          if (nums && nums.length) {
            nums.sort(function (a, b) {
              return parseFloat(b.replace(/\./g, '')) - parseFloat(a.replace(/\./g, ''));
            });
            return nums[0];
          }
        }
      }
    }
    return null;
  }

  var ultimo = '';
  function atualizar() {
    var texto = '🪙 ' + (lerSaldo() || '0');
    if (texto !== ultimo) { ultimo = texto; badge.textContent = texto; }
  }
  atualizar();
  setInterval(atualizar, 3000);

  // ---- idioma: esconde o botao PT do topo ----
  function acharBotaoPT() {
    var els = document.querySelectorAll('button,a,div,span,select');
    for (var i = 0; i < els.length; i++) {
      var t = (els[i].textContent || '').trim().toUpperCase();
      var r = els[i].getBoundingClientRect();
      if ((t === 'PT' || t === '🇧🇷 PT' || t.indexOf('PT') === 0 && t.length <= 6) &&
          r.top < 90 && r.left > window.innerWidth * 0.6) {
        return els[i];
      }
    }
    return null;
  }

  var btnPT = null;
  function esconderPT() {
    if (!btnPT) btnPT = acharBotaoPT();
    if (btnPT) {
      var alvo = btnPT.closest('button,a') || btnPT;
      alvo.style.display = 'none';
    }
  }
  esconderPT();
  setTimeout(esconderPT, 1000);
  setTimeout(esconderPT, 3000);

  // ---- idioma dentro de Configuracoes ----
  document.addEventListener('click', function () {
    setTimeout(function () {
      esconderPT();
      if (document.getElementById('idioma-config')) return;
      var titulos = document.querySelectorAll('h1,h2,h3');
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
      caixa.style.cssText = 'margin:18px 0;padding:16px;background:rgba(255,255,255,.04);' +
        'border:1px solid rgba(255,255,255,.1);border-radius:12px;' +
        'display:flex;align-items:center;gap:12px;flex-wrap:wrap';

      var rotulo = document.createElement('span');
      rotulo.textContent = '🌐 Idioma / Language';
      rotulo.style.cssText = 'font-weight:700;font-size:16px';
      caixa.appendChild(rotulo);

      ['PT', 'EN'].forEach(function (sigla) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = sigla === 'PT' ? '🇧🇷 Português' : '🇺🇸 English';
        b.style.cssText = 'padding:8px 16px;border-radius:999px;cursor:pointer;' +
          'border:1px solid #ffd54a;background:transparent;color:inherit;font-weight:700';
        b.addEventListener('click', function () {
          if (btnPT) {
            var alvo = btnPT.closest('button,a') || btnPT;
            alvo.style.display = '';
            alvo.click();
            setTimeout(function () {
              var opcoes = document.querySelectorAll('button,a,li,div,span');
              for (var j = 0; j < opcoes.length; j++) {
                var t = (opcoes[j].textContent || '').trim().toUpperCase();
                if (t === sigla || t.indexOf(sigla) === 0 && t.length <= 12) {
                  opcoes[j].click();
                  break;
                }
              }
              setTimeout(esconderPT, 500);
            }, 300);
          }
        });
        caixa.appendChild(b);
      });

      destino.appendChild(caixa);
    }, 350);
  });
})();