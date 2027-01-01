// carteira.js v29
(function () {
  if (window.__carteiraCarregada) return;
  window.__carteiraCarregada = true;

  var estilo = document.createElement('style');
  estilo.textContent =
    '#badge-moedas{position:fixed;top:10px;right:24px;z-index:99999;' +
    'background:linear-gradient(180deg,#2a2a33,#17171d);color:#ffd54a;' +
    'border:2px solid #ffd54a;border-radius:999px;padding:10px 22px;' +
    'font-weight:800;font-size:22px;cursor:pointer;font-family:inherit;' +
    'box-shadow:0 4px 16px rgba(0,0,0,.5);display:flex;align-items:center;gap:10px}' +
    '#badge-moedas:hover{transform:scale(1.04)}' +
    '#badge-moedas .moeda{width:26px;height:26px;border-radius:50%;flex:none;' +
    'background:radial-gradient(circle at 35% 35%,#ffe98a,#f5b301 70%);' +
    'border:2px solid #b97e00;color:#7a5200;font-size:16px;font-weight:900;' +
    'display:flex;align-items:center;justify-content:center}' +
    '@media(max-width:700px){#badge-moedas{font-size:16px;padding:7px 14px;right:12px}}';
  document.head.appendChild(estilo);

  var badge = document.createElement('button');
  badge.id = 'badge-moedas';
  badge.type = 'button';
  badge.title = 'Abrir carteira';
  badge.innerHTML = '<span class="moeda">$</span><span id="badge-valor">...</span>';
  document.body.appendChild(badge);

  badge.addEventListener('click', function () {
    var itens = document.querySelectorAll('a,button,li,div,span');
    for (var i = 0; i < itens.length; i++) {
      if ((itens[i].textContent || '').trim() === 'Carteira') { itens[i].click(); return; }
    }
  });

  function lerSaldo() {
    var todos = document.querySelectorAll('div,span,p,strong,b,h1,h2,h3');
    for (var i = 0; i < todos.length; i++) {
      if ((todos[i].textContent || '').trim() === 'Moedas') {
        var el = todos[i];
        for (var n = 0; n < 4 && el; n++) {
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

  function atualizar() {
    var v = document.getElementById('badge-valor');
    if (v) v.textContent = lerSaldo() || '0';
  }
  atualizar();
  setInterval(atualizar, 3000);

  function acharBotaoPT() {
    var els = document.querySelectorAll('button,a,div,span,select');
    for (var i = 0; i < els.length; i++) {
      var t = (els[i].textContent || '').trim().toUpperCase();
      var r = els[i].getBoundingClientRect();
      if (t.indexOf('PT') !== -1 && t.length <= 6 && r.top < 90 &&
          r.left > window.innerWidth * 0.6) return els[i];
    }
    return null;
  }

  var btnPT = null;
  function esconderPT() {
    if (!btnPT) btnPT = acharBotaoPT();
    if (btnPT) (btnPT.closest('button,a') || btnPT).style.display = 'none';
  }
  esconderPT();
  setTimeout(esconderPT, 1000);
  setTimeout(esconderPT, 3000);

  document.addEventListener('click', function () {
    setTimeout(function () {
      esconderPT();
      if (document.getElementById('idioma-config')) return;
      var titulos = document.querySelectorAll('h1,h2,h3,div,span');
      var destino = null;
      for (var i = 0; i < titulos.length; i++) {
        var t = (titulos[i].textContent || '').trim();
        if (t.indexOf('Configura') === 0 && t.length < 25 &&
            titulos[i].offsetParent !== null &&
            titulos[i].getBoundingClientRect().left > 200) {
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
      rotulo.textContent = 'Idioma / Language';
      rotulo.style.cssText = 'font-weight:700;font-size:16px';
      caixa.appendChild(rotulo);

      ['PT', 'EN'].forEach(function (sigla) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = sigla === 'PT' ? 'Portugues (PT)' : 'English (EN)';
        b.style.cssText = 'padding:8px 16px;border-radius:999px;cursor:pointer;' +
          'border:1px solid #ffd54a;background:transparent;color:inherit;font-weight:700';
        b.addEventListener('click', function () {
          if (!btnPT) return;
          var alvo = btnPT.closest('button,a') || btnPT;
          alvo.style.display = '';
          alvo.click();
          setTimeout(function () {
            var op = document.querySelectorAll('button,a,li,div,span');
            for (var j = 0; j < op.length; j++) {
              var t = (op[j].textContent || '').trim().toUpperCase();
              if (t === sigla || (t.indexOf(sigla) === 0 && t.length <= 12)) {
                op[j].click(); break;
              }
            }
            setTimeout(esconderPT, 500);
          }, 300);
        });
        caixa.appendChild(b);
      });

      destino.appendChild(caixa);
    }, 350);
  });
})();