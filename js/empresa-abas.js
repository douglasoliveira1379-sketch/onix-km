(function(){
var css=document.createElement('style');
css.textContent='#empresa-minha .card{background:linear-gradient(160deg,#0d1b2e,#0a1420);border:1px solid #1d3a52;border-radius:18px;padding:18px;margin:14px 0;box-shadow:0 8px 24px rgba(0,0,0,.45)}#empresa-minha h3{color:#fff}#emp-abas{display:flex;gap:6px;margin:14px 0;padding:6px;border-radius:999px;background:rgba(20,40,60,.55);border:1px solid #1d3a52;backdrop-filter:blur(8px)}.emp-aba{flex:1;padding:11px;border-radius:999px;border:none;background:transparent;color:#9fb6c9;font-weight:700;cursor:pointer}.emp-aba.on{background:linear-gradient(90deg,#00c853,#00e676);color:#04150a;box-shadow:0 0 18px rgba(0,230,118,.45)}.rk-linha{display:flex;align-items:center;gap:12px;padding:12px 4px;border-bottom:1px solid #1d3a52}.rk-pos{font-size:20px;width:36px;text-align:center}.rk-km{margin-left:auto;font-weight:800;color:#00e676}.emp-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0}.emp-stat{background:linear-gradient(160deg,#0d1b2e,#0a1420);border:1px solid #1d3a52;border-radius:16px;padding:16px 8px;text-align:center}.emp-stat b{display:block;font-size:24px;color:#00e676}.emp-stat span{font-size:12px;color:#9fb6c9}';
document.head.appendChild(css);
function montar(){
var box=document.getElementById('empresa-minha');
if(!box||box.hidden||document.getElementById('emp-abas')||typeof empDados==='undefined'||!empDados.minha)return;
var filhos=[].slice.call(box.children);
if(filhos.length<2)return;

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
p.innerHTML='<div class="card"><h3>🏆 Ranking interno</h3><p style="color:#999">Só motoristas da empresa, por km rodado.</p>'+membros.map(function(m,i){
return '<div class="rk-linha"><span class="rk-pos">'+(medalha[i]||(i+1)+'º')+'</span><b>'+(m.nome||m.apelido||'Motorista')+'</b><span class="rk-km">'+Math.round(soma[m.id]||0).toLocaleString('pt-BR')+' km</span></div>';}).join('')+'</div>';
}
new MutationObserver(montar).observe(document.body,{childList:true,subtree:true});
setInterval(montar,1000);
})();
