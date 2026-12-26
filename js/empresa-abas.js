(function(){
var css=document.createElement('style');
css.textContent='#empresa-minha .card{border-radius:16px;padding:18px;margin:14px 0}#emp-abas{display:flex;gap:8px;margin:14px 0;flex-wrap:wrap}.emp-aba{flex:1;padding:12px;border-radius:999px;border:1px solid #333;background:#161616;color:#bbb;font-weight:700;cursor:pointer}.emp-aba.on{background:#f5c518;color:#111;border-color:#f5c518}.rk-linha{display:flex;align-items:center;gap:12px;padding:12px 4px;border-bottom:1px solid #262626}.rk-pos{font-size:20px;width:36px;text-align:center}.rk-km{margin-left:auto;font-weight:800;color:#f5c518}';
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
