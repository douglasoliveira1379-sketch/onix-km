(function(){
var css=document.createElement('style');
css.textContent='#empresa-minha .card{background:linear-gradient(160deg,#0d1b2e,#0a1420);border:1px solid #1d3a52;border-radius:18px;padding:18px;margin:14px 0;box-shadow:0 8px 24px rgba(0,0,0,.45)}#empresa-minha h3{color:#fff}#emp-abas{display:flex;gap:6px;margin:14px 0;padding:6px;border-radius:999px;background:rgba(20,40,60,.55);border:1px solid #1d3a52;backdrop-filter:blur(8px)}.emp-aba{flex:1;padding:11px;border-radius:999px;border:none;background:transparent;color:#9fb6c9;font-weight:700;cursor:pointer}.emp-aba.on{background:linear-gradient(90deg,#00c853,#00e676);color:#04150a;box-shadow:0 0 18px rgba(0,230,118,.45)}.rk-linha{display:flex;align-items:center;gap:12px;padding:12px 4px;border-bottom:1px solid #1d3a52}.rk-pos{font-size:20px;width:36px;text-align:center}.rk-km{margin-left:auto;font-weight:800;color:#00e676}.emp-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0}.emp-stat{background:linear-gradient(160deg,#0d1b2e,#0a1420);border:1px solid #1d3a52;border-radius:16px;padding:16px 8px;text-align:center}.emp-stat b{display:block;font-size:24px;color:#00e676}.emp-stat span{font-size:12px;color:#9fb6c9}.rk-podio{display:flex;align-items:flex-end;justify-content:center;gap:14px;margin:18px 0 8px}.rk-top{text-align:center;width:30%}.rk-av{width:58px;height:58px;margin:0 auto;border-radius:50%;background:linear-gradient(160deg,#12314d,#0a1420);border:2px solid #1d3a52;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;color:#00e676}.rk-top.um .rk-av{width:74px;height:74px;font-size:30px;border-color:#ffd54f;box-shadow:0 0 22px rgba(255,213,79,.45)}.rk-base{margin-top:8px;border-radius:12px 12px 0 0;background:linear-gradient(180deg,#00c853,#007a33);color:#04150a;font-weight:900;padding:8px 4px}.rk-nome{font-weight:700;font-size:13px;margin-top:8px;word-break:break-word}.rk-top small{color:#00e676;font-weight:700}';
document.head.appendChild(css);css.textContent+=`#empresa-minha div[style*="190px"]{display:none!important}
#empresa-minha div[style*="-55px"]{margin-top:16px!important}
.emp-banner{position:relative;overflow:hidden;border-radius:20px;margin:0 0 16px;padding:34px 30px;min-height:150px;display:flex;align-items:center;justify-content:space-between;background:linear-gradient(115deg,#04101e 20%,#0a2a4a 55%,#005c2e 130%);border:1px solid rgba(0,230,118,.35);box-shadow:0 18px 44px rgba(0,0,0,.45)}
.emp-banner::before{content:'';position:absolute;left:0;right:0;bottom:16px;height:6px;background:repeating-linear-gradient(90deg,#ffd54f 0 46px,transparent 46px 82px);opacity:.85;animation:rkRoad 1.1s linear infinite}
@keyframes rkRoad{to{background-position-x:82px}}
.emp-banner::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 85% 10%,rgba(0,230,118,.35),transparent 55%)}
.emp-banner-txt{position:relative;z-index:1;display:flex;align-items:center;gap:18px}
.emp-banner-txt h2{margin:0;font-size:clamp(26px,5vw,44px);font-weight:900;letter-spacing:.5px;text-transform:uppercase;background:linear-gradient(180deg,#fff,#8fd8ff);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 4px 14px rgba(0,176,255,.45))}
.emp-banner-txt p{margin:6px 0 0;color:#b9f6ca;font-size:16px}
.emp-banner-truck{position:relative;z-index:1;font-size:clamp(70px,13vw,128px);line-height:1;filter:drop-shadow(0 14px 22px rgba(0,0,0,.6));animation:rkTruck 2.4s ease-in-out infinite}
@keyframes rkTruck{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}`;css.textContent+=`.rk-podio{position:relative;overflow:hidden}
.rk-podio::before{content:'';position:absolute;inset:0;background-image:radial-gradient(2px 2px at 12% 22%,#fff,transparent),radial-gradient(2px 2px at 82% 16%,#b9f6ca,transparent),radial-gradient(3px 3px at 65% 34%,#fff,transparent),radial-gradient(2px 2px at 30% 10%,#ffe082,transparent),radial-gradient(2px 2px at 92% 42%,#fff,transparent),radial-gradient(2px 2px at 6% 52%,#b9f6ca,transparent);opacity:.85;pointer-events:none}
.rk-podio::after{content:'';position:absolute;top:-10%;left:50%;width:340px;height:120%;transform:translateX(-50%);background:linear-gradient(180deg,rgba(255,213,79,.28),transparent 70%);clip-path:polygon(42% 0,58% 0,100% 100%,0 100%);pointer-events:none}
.rk-top{position:relative;z-index:1}
.rk-coroa{animation:rkBounce 1.6s ease-in-out infinite}
@keyframes rkBounce{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-8px) rotate(4deg)}}
.rk-av{position:relative}
.rk-av::after{content:'';position:absolute;inset:-10px;border-radius:50%;border:2px dashed rgba(0,230,118,.75);animation:rkSpin 9s linear infinite}
.rk-top:nth-child(2) .rk-av::after{border-color:rgba(255,213,79,.9)}
@keyframes rkSpin{to{transform:rotate(360deg)}}
.rk-base{position:relative;overflow:hidden}
.rk-base::before{content:'';position:absolute;top:0;left:8%;right:8%;height:10px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,230,118,.95),transparent 70%)}
.rk-top:nth-child(2) .rk-base::before{background:radial-gradient(ellipse,rgba(255,213,79,.95),transparent 70%)}
.rk-base::after{content:'';position:absolute;top:0;bottom:0;width:55%;left:-70%;background:linear-gradient(105deg,transparent,rgba(255,255,255,.28),transparent);animation:rkShine 3.2s ease-in-out infinite}
@keyframes rkShine{0%{left:-70%}55%,100%{left:120%}}
.rk-num{background:linear-gradient(180deg,#fff8e1,#ffb300);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 3px 8px rgba(255,179,0,.55))}
.rk-top:nth-child(1) .rk-num{background:linear-gradient(180deg,#fff,#90a4ae);-webkit-background-clip:text;background-clip:text}
.rk-top:nth-child(3) .rk-num{background:linear-gradient(180deg,#ffccbc,#e64a19);-webkit-background-clip:text;background-clip:text}`;css.textContent+=`.rk-base{align-items:center!important;justify-content:flex-start!important;text-align:center!important}
.rk-top:nth-child(2) .rk-num{color:#ffd54f!important;text-shadow:0 0 20px rgba(255,193,7,.8)!important}
.rk-placa{margin-left:auto!important;margin-right:auto!important}`;css.textContent+=`.rk-top:nth-child(1) .rk-base,.rk-top:nth-child(2) .rk-base,.rk-top:nth-child(3) .rk-base{background:linear-gradient(180deg,#33465c,#0a141f 70%)!important}
.rk-placa{color:#fff!important;background:rgba(0,0,0,.65)!important}
.rk-placa small{background:none!important;color:#00e676!important;font-size:14px!important}
.rk-num{color:#ffd54f!important}
.rk-top:nth-child(1) .rk-num{color:#eceff1!important}
.rk-top:nth-child(3) .rk-num{color:#ffab91!important}`;css.textContent+=`.rk-podio{max-width:640px;padding:30px 22px 0;gap:6px}
.rk-coroa{font-size:36px;line-height:1;filter:drop-shadow(0 4px 10px rgba(255,193,7,.55))}
.rk-av{margin-top:6px;border:3px solid #00e676;box-shadow:0 0 24px rgba(0,230,118,.65)}
.rk-top:nth-child(1) .rk-av{border-color:#cfd8dc;box-shadow:0 0 20px rgba(207,216,220,.6)}
.rk-top:nth-child(2) .rk-av{border-color:#ffd54f}
.rk-top:nth-child(3) .rk-av{border-color:#ff8a65;box-shadow:0 0 20px rgba(255,138,101,.6)}
.rk-base{clip-path:polygon(14% 0,86% 0,100% 100%,0 100%);background:linear-gradient(180deg,#33465c,#0a141f 70%);border-radius:0;flex-direction:column;align-items:center;justify-content:flex-start;padding:22px 8px 0;box-shadow:none}
.rk-num{font-size:46px;font-weight:900;color:#ffd54f;text-shadow:0 0 20px rgba(255,193,7,.75);line-height:1}
.rk-top:nth-child(1) .rk-num{color:#eceff1;text-shadow:0 0 18px rgba(236,239,241,.7)}
.rk-top:nth-child(3) .rk-num{color:#ffab91;text-shadow:0 0 18px rgba(255,138,101,.7)}
.rk-placa{background:rgba(0,0,0,.6);border:1px solid rgba(255,213,79,.55);border-radius:10px;padding:7px 12px;margin-top:12px;max-width:92%}
.rk-top:nth-child(1) .rk-placa{border-color:rgba(207,216,220,.55)}
.rk-top:nth-child(3) .rk-placa{border-color:rgba(255,138,101,.55)}
.rk-placa b{display:block;font-size:13px;word-break:break-word}
.rk-placa small{background:none;padding:0;margin-top:2px}`;css.textContent+=`.rk-podio{background:radial-gradient(ellipse at 50% 0%,rgba(0,230,118,.22),rgba(13,33,55,.55) 65%);border:1px solid rgba(0,230,118,.3);border-radius:20px;padding:26px 18px 0;box-shadow:0 18px 40px rgba(0,0,0,.35)}
.rk-av{background:linear-gradient(160deg,#1e88e5,#0a1a2c)}
.rk-nome{display:inline-block;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:3px 10px}
.rk-top small{display:inline-block;margin-top:6px;background:rgba(0,230,118,.16);padding:2px 10px;border-radius:999px}
.rk-base{margin-top:10px}`;css.textContent+=`.rk-podio{max-width:560px;margin:28px auto 12px;gap:10px}
.rk-top{width:32%}
.rk-base{border-radius:14px 14px 6px 6px;font-size:24px;display:flex;align-items:flex-start;justify-content:center;padding-top:10px;box-shadow:inset 0 2px 0 rgba(255,255,255,.55),0 12px 26px rgba(0,0,0,.4)}
.rk-top:nth-child(1) .rk-base{background:linear-gradient(180deg,#eceff1,#90a4ae)}
.rk-top:nth-child(1) .rk-av{border-color:#cfd8dc;color:#eceff1}
.rk-top:nth-child(2) .rk-base{background:linear-gradient(180deg,#ffe082,#ffb300)}
.rk-top:nth-child(2) .rk-av{animation:rkGlow 1.8s ease-in-out infinite}
.rk-top:nth-child(3) .rk-base{background:linear-gradient(180deg,#ffccbc,#d84315)}
.rk-top:nth-child(3) .rk-av{border-color:#ffab91;color:#ffccbc}
@keyframes rkGlow{0%,100%{box-shadow:0 0 14px rgba(255,213,79,.35)}50%{box-shadow:0 0 34px rgba(255,213,79,.8)}}`;
function montar(){
var box=document.getElementById('empresa-minha');
if(!box||box.hidden||document.getElementById('emp-abas')||typeof empDados==='undefined'||!empDados.minha)return;
var filhos=[].slice.call(box.children);
if(filhos.length<2)return;

if(!document.querySelector('.emp-banner')&&window.empDados&&empDados.minha){
var bn=document.createElement('div');bn.className='emp-banner';
bn.innerHTML='<div class="emp-banner-txt">'+(window.empBrasao?empBrasao(empDados.minha):'')+'<div><h2>'+empDados.minha.nome+'</h2><p>'+(empDados.minha.descricao||'Transporte com forca e estilo')+'</p></div></div><div class="emp-banner-truck">&#128667;</div>';
if(empDados.minha.banner_url){bn.style.backgroundImage='linear-gradient(90deg,rgba(2,10,20,.88) 25%,rgba(2,10,20,.25) 70%),url('+empDados.minha.banner_url+')';bn.style.backgroundSize='cover';bn.style.backgroundPosition='center';bn.style.minHeight='220px';var tr=bn.querySelector('.emp-banner-truck');if(tr)tr.remove();}
var capa=box.querySelector('div[style*="190px"]');if(capa)capa.style.display='none';
box.parentNode.insertBefore(bn,box);}
var capa2=box.querySelector('div[style*="190px"]');if(capa2)capa2.style.display='none';
var abas=document.createElement('div');abas.id='emp-abas';
abas.innerHTML='<button class="emp-aba on" data-p="geral">Visão geral</button><button class="emp-aba" data-p="ranking">🏆 Ranking</button><button class="emp-aba" data-p="config">⚙️ Configurações</button>';
var paineis={};
['geral','ranking','config'].forEach(function(n){var d=document.createElement('div');d.id='emp-painel-'+n;d.hidden=n!=='geral';paineis[n]=d;});
box.insertBefore(abas,filhos[1]);
box.appendChild(paineis.geral);box.appendChild(paineis.ranking);box.appendChild(paineis.config);
filhos.slice(1).forEach(function(el){
var config=el.querySelector&&el.querySelector('#emp-edit-nome,#ep-publico,[id^="ep-"]');
(config?paineis.config:paineis.geral).appendChild(el);});
var tit=[].slice.call(paineis.geral.querySelectorAll('h1,h2,h3,h4')).find(function(e){return e.textContent.indexOf('Configura')>-1&&e.textContent.indexOf('empresa')>-1;});
if(tit){var wrap=document.createElement('div');wrap.className='card';var no=tit;while(no){var prox=no.nextSibling;wrap.appendChild(no);no=prox;}paineis.config.appendChild(wrap);}
if(!document.getElementById('emp-edit-nome')){abas.querySelector('[data-p="config"]').remove();paineis.config.remove();}
var st=document.createElement('div');st.className='emp-stats';
var membros=empDados.perfis.filter(function(x){return x.empresa_id===empDados.minha.id;});
st.innerHTML='<div class="emp-stat"><b>'+membros.length+'</b><span>Motoristas</span></div><div class="emp-stat"><b id="emp-km">...</b><span>Km rodados</span></div><div class="emp-stat"><b id="emp-viagens">...</b><span>Viagens</span></div>';
paineis.geral.prepend(st);
sb.from('viagens').select('km_rodado').in('user_id',membros.map(function(m){return m.id;})).then(function(r){
var km=(r.data||[]).reduce(function(a,v){return a+(+v.km_rodado||0);},0);
document.getElementById('emp-km').textContent=Math.round(km).toLocaleString('pt-BR');
document.getElementById('emp-viagens').textContent=(r.data||[]).length;});
abas.addEventListener('click',function(e){
var b=e.target.closest('.emp-aba');if(!b)return;
abas.querySelectorAll('.emp-aba').forEach(function(x){x.classList.toggle('on',x===b);});
Object.keys(paineis).forEach(function(n){paineis[n].hidden=n!==b.dataset.p;});
if(b.dataset.p==='ranking')ranking(paineis.ranking);});
}
async function ranking(p){
p.innerHTML='<div class="card"><h3>🏆 Ranking interno</h3><p>Carregando...</p></div>';
var membros=empDados.perfis.filter(function(x){return x.empresa_id===empDados.minha.id;});
var ids=membros.map(function(m){return m.id;});
var r=await sb.from('viagens').select('user_id,km_rodado').in('user_id',ids);
var soma={};(r.data||[]).forEach(function(v){soma[v.user_id]=(soma[v.user_id]||0)+(+v.km_rodado||0);});
membros.sort(function(a,b){return (soma[b.id]||0)-(soma[a.id]||0);});
var medalha=['🥇','🥈','🥉'];
var ordem=[1,0,2];
var altura={0:200,1:158,2:126};
var coroa=['&#128081;','&#129352;','&#129353;'];
var podio='<div class="rk-podio">'+ordem.map(function(i){var m=membros[i]||{nome:'Vago'};
return '<div class="rk-top'+(i===0?' um':'')+'"><div class="rk-coroa">'+coroa[i]+'</div><div class="rk-av">'+(m.nome||'M').charAt(0).toUpperCase()+'</div><div class="rk-base" style="height:'+altura[i]+'px"><div class="rk-num">'+(i+1)+'&#186;</div><div class="rk-placa"><b>'+(m.nome||'Motorista')+'</b><small>'+Math.round(soma[m.id]||0).toLocaleString('pt-BR')+' km</small></div></div></div>';}).join('')+'</div>';

p.innerHTML='<div class="card"><h3>🏆 Ranking interno</h3><p style="color:#999">Só motoristas da empresa, por km rodado.</p>'+podio+membros.map(function(m,i){
return '<div class="rk-linha"><span class="rk-pos">'+(medalha[i]||(i+1)+'º')+'</span><b>'+(m.nome||m.apelido||'Motorista')+'</b><span class="rk-km">'+Math.round(soma[m.id]||0).toLocaleString('pt-BR')+' km</span></div>';}).join('')+'</div>';
}
new MutationObserver(montar).observe(document.body,{childList:true,subtree:true});
setInterval(montar,1000);
})();
