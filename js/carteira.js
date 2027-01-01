(function(){
 if(window.__oxTrava)return;window.__oxTrava=1;
 var orig=Storage.prototype.setItem;
 Storage.prototype.setItem=function(k,v){
  if(k==='onixDivisoes'&&!window.__oxLimparContrato){
   try{
    var antigo=JSON.parse(localStorage.getItem(k)||'[]'),novo=JSON.parse(v);
    novo.forEach(function(div){
     var velho=antigo.filter(function(x){return x.tipo===div.tipo})[0];
     if(velho&&velho.contrato&&velho.contrato!=='-'&&(!div.contrato||div.contrato==='-')){
      ['contrato','tarefas','recompensa','inicio','fim','tarefasFeitas','km'].forEach(function(c){if(velho[c]!==undefined)div[c]=velho[c]});
     }
    });
    v=JSON.stringify(novo);
   }catch(e){}
  }
  return orig.call(this,k,v);
 };
})();
(function(){
function hist(){try{return JSON.parse(localStorage.getItem('oxHistorico')||'[]')}catch(e){return[]}}
function divs(){try{return JSON.parse(localStorage.getItem('onixDivisoes')||'[]')}catch(e){return[]}}
function salvarDivs(d){localStorage.setItem('onixDivisoes',JSON.stringify(d))}
function norm(s){return (s||'').toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()}
function moedas(t){return Math.round((Number(t.km_rodado)||0)*0.4+25+(Number(t.dano||0)===0?25:0))}
function viagens(){try{return estado.viagens||[]}catch(e){return[]}}
function ganhos(){return viagens().reduce(function(s,t){return s+moedas(t)},0)}
function saldo(){return ganhos()-hist().reduce(function(s,h){return s+h.valor},0)+(window.__oxExtratoDB||0)}
function registrar(nome,valor){
 var h=hist();h.push({nome:nome,valor:valor,data:new Date().toISOString().slice(0,10)});
 localStorage.setItem('oxHistorico',JSON.stringify(h));desenhar();
}
async function carregarExtratoDB(){
 try{
  if(!window.sb)return;
  var s=await sb.auth.getSession();
  if(!s.data.session)return;
  var r=await sb.from('motorista_extrato').select('*').eq('user_id',s.data.session.user.id).order('criado_em',{ascending:false});
  window.__oxExtratoItens=r.data||[];
  window.__oxExtratoDB=(r.data||[]).reduce(function(a,e){return a+Number(e.valor||0)},0);
 }catch(e){}
}
setInterval(carregarExtratoDB,5000);carregarExtratoDB();
function moverLinguagens(){
 var destino=null;
 document.querySelectorAll('h1,h2,h3').forEach(function(e){
  if(/Configura/i.test(e.textContent)&&e.offsetParent!==null)destino=e.parentNode;
 });
 if(!destino||document.getElementById('ox-idioma'))return;
 var alvo=null;
 document.querySelectorAll('select').forEach(function(s){
  if(/Portugu|English|Espa/i.test(s.textContent))alvo=s;
 });
 if(!alvo){
  document.querySelectorAll('div,span,button,nav').forEach(function(e){
   if(e.children.length<=4&&/🇧🇷|🇺🇸|🇪🇸|🇬🇧/.test(e.textContent)&&e.offsetParent!==null&&e.getBoundingClientRect().top<140)alvo=e;
  });
 }
 if(alvo){
  var caixa=document.createElement('div');caixa.id='ox-idioma';
  caixa.style.cssText='background:#0b1e3a;color:#fff;border:1px solid #2b6cb0;border-radius:16px;padding:16px;margin:12px 0;font-family:Arial';
  caixa.innerHTML='<b>🌐 Idioma / Language</b><br><br>';
  alvo.style.position='static';
  caixa.appendChild(alvo);
  destino.appendChild(caixa);
 }
}
function instalar(){if(window.__oxWrap||!window.ox4Novo||!window.ox4Aceitar)return;window.__oxWrap=true;
var comprarOriginal=window.ox4Novo;
if(comprarOriginal)window.ox4Novo=function(i){
 var antes=divs().length,preco=0,nome='',confirmOriginal=window.confirm;
 window.confirm=function(msg){
  var m=String(msg).match(/divis.o\s+(.+?)\s+por\s+([\d.]+)/i);
  if(m){nome=m[1];preco=Number(m[2].replace(/\./g,''))}
  if(preco>saldo()){alert('Moedas insuficientes. Custa '+preco.toLocaleString('pt-BR')+' e você tem '+saldo().toLocaleString('pt-BR'));return false}
  return confirmOriginal(msg);
 };
 comprarOriginal(i);
 window.confirm=confirmOriginal;
 if(divs().length>antes){var dd2=divs();dd2.forEach(function(x){if(x.tipo===nome)x.compradoEmTs=Date.now()});salvarDivs(dd2);if(preco)registrar('Compra da divisão '+nome,preco);location.reload()}
};
var aceitarOriginal=window.ox4Aceitar;
if(aceitarOriginal)window.ox4Aceitar=function(i,j){
 aceitarOriginal(i,j);
 var d=divs();
 if(d[i]&&d[i].contrato&&d[i].contrato!=='-'){
  var ini=new Date();
  d[i].inicio=ini.toISOString();
  d[i].fim=new Date(ini.getTime()+10*86400000).toISOString();
  d[i].status='ativo';d[i].tarefasFeitas=[];d[i].bonusPago=false;
  salvarDivs(d);
  alert('Contrato ATIVO por 10 dias. Termina em '+d[i].fim.slice(0,10));
 }
 location.reload();
};
}
setInterval(instalar,500);instalar();
function atualizarTarefas(d){
 var mudou=false;
 d.forEach(function(div){
  if(!div.tarefas||!div.tarefas.length)return;
  if(!div.tarefasFeitas)div.tarefasFeitas=[];
  var usadas={};
  div.tarefas.forEach(function(tarefa,idx){
   if(div.tarefasFeitas[idx])return;
   var partes=String(tarefa).split(/->|→/);
   if(partes.length<2)return;
   viagens().forEach(function(t,vi){
    if(usadas[vi]||div.tarefasFeitas[idx])return;
    var depois=!div.inicio||!t.data_entrega||new Date(t.data_entrega)>=new Date(div.inicio);
    if(depois&&norm(t.origem)===norm(partes[0])&&norm(t.destino)===norm(partes[1].replace(/\(.*$/,''))){
     div.tarefasFeitas[idx]=true;usadas[vi]=true;mudou=true;
    }
   });
  });
  var feitas=div.tarefasFeitas.filter(Boolean).length;
  if(feitas===div.tarefas.length&&!div.bonusPago){
   div.bonusPago=true;div.status='concluido';mudou=true;
   var premio=Number(div.recompensa)||0;
   if(premio)registrar('Bônus contrato concluído '+div.tipo,-premio);
   alert('🎉 Contrato concluído! +'+premio.toLocaleString('pt-BR')+' moedas');
  }
 });
 if(mudou)salvarDivs(d);
 return d;
}
function desenhar(){
 moverLinguagens();
 if(!document.getElementById('ox-estilo')){
  var st=document.createElement('style');st.id='ox-estilo';
  st.textContent='.ox-minhas,.ox-minhas tbody{display:block!important;width:100%!important}.ox-minhas thead{display:none!important}.ox-minhas tr{display:flex!important;flex-wrap:wrap;align-items:center;gap:10px;background:rgba(10,25,60,.85);border:1px solid #2b6cb0;border-radius:12px;padding:12px;margin-bottom:10px}.ox-minhas td{display:block!important;border:none!important;white-space:normal!important}.ox-minhas td button{margin:2px!important}';
  document.head.appendChild(st);
 }
 var topo=document.getElementById('ox-moedas-topo');
 if(!topo){
  topo=document.createElement('div');topo.id='ox-moedas-topo';
  topo.style.cssText='position:fixed;top:14px;right:20px;z-index:9999;background:linear-gradient(135deg,#13294f,#0e1e3d);border:1px solid #f5b301;color:#f5b301;font-family:Arial;font-weight:bold;font-size:16px;padding:9px 18px;border-radius:99px;box-shadow:0 4px 18px rgba(0,0,0,.45);white-space:nowrap';
  document.body.appendChild(topo);
 }
 topo.textContent='💰 '+saldo().toLocaleString('pt-BR')+' moedas';
 var textoGanhos=ganhos().toLocaleString('pt-BR');
 var textoSaldo=saldo().toLocaleString('pt-BR');
 if(textoGanhos!==textoSaldo){
  document.querySelectorAll('b,strong,span,div,h2,h3').forEach(function(e){
   if(e.children.length===0&&e.id!=='ox-moedas-topo'&&e.textContent.trim()===textoGanhos)e.textContent=textoSaldo;
  });
 }
 document.querySelectorAll('table').forEach(function(t){if(t.textContent.indexOf('Contratos')>-1&&t.textContent.indexOf('Agricultura')>-1)t.classList.add('ox-minhas')});
 var resetTs=Number(localStorage.getItem('oxResetTs')||0);
 if(!resetTs){resetTs=Date.now();localStorage.setItem('oxResetTs',resetTs);localStorage.removeItem('oxContratoBackup')}
 var dd=divs(),mudou=false;
 dd=dd.filter(function(div){var manter=div.tipo==='Agricultura'||Number(div.compradoEmTs||0)>resetTs;if(!manter)mudou=true;return manter});
 if(!localStorage.getItem('oxResetFeito')){
  localStorage.setItem('oxResetFeito','1');
  dd.forEach(function(div){if(div.tipo==='Agricultura'){div.contrato='-';div.tarefas=[];div.recompensa=0;delete div.fim;delete div.inicio;delete div.tarefasFeitas}});
  window.__oxLimparContrato=1;salvarDivs(dd);location.reload();return;
 }
 if(mudou)salvarDivs(dd);
 var backups=[];try{backups=JSON.parse(localStorage.getItem('oxContratoBackup')||'[]')}catch(e){}
 dd.forEach(function(div){
  if(div.contrato&&div.contrato!=='-'&&div.tarefas&&div.tarefas.length){
   backups=backups.filter(function(b){return b.tipo!==div.tipo});backups.push(div);
  }
 });
 localStorage.setItem('oxContratoBackup',JSON.stringify(backups));
 var restaurou=false;
 backups.forEach(function(b){
  var div=dd.filter(function(x){return x.tipo===b.tipo})[0];
  if(div&&div.contrato!==b.contrato){Object.assign(div,b);restaurou=true}
 });
 if(restaurou){salvarDivs(dd);if(!sessionStorage.getItem('oxRestaurou')){sessionStorage.setItem('oxRestaurou','1');location.reload();return}}
 var el=document.getElementById('cv-moedas');
 if(el)el.textContent=saldo().toLocaleString('pt-BR');
 var box=document.getElementById('ox-historico');
 if(!box&&el&&el.parentNode&&el.parentNode.parentNode){
  box=document.createElement('div');box.id='ox-historico';
  box.style.cssText='margin-top:12px;background:#111827;color:#fff;border-radius:12px;padding:14px;font-family:Arial';
  el.parentNode.parentNode.appendChild(box);
 }
 if(box){
  var itens=viagens().map(function(t){return{nome:'Viagem '+(t.origem||'')+' → '+(t.destino||'')+' ('+(t.carga||'')+')',valor:moedas(t),data:(t.data_entrega||'').slice(0,[STRIPPED]
   .concat(hist().map(function(h){return{nome:h.nome,valor:-h.valor,data:h.data}}))
   .concat((window.__oxExtratoItens||[]).map(function(e){return{nome:e.descricao+(e.antes!=null?' (antes '+Number(e.antes).toLocaleString('pt-BR')+' → restou '+Number(e.depois).toLocaleString('pt-BR')+')':''),valor:e.valor,data:(e.criado_em||'').slice(0,[STRIPPED]
   .sort(function(a,b){return String(b.data).localeCompare(String(a.data))});
  box.innerHTML='<b>Histórico</b>'+(itens.length?itens.map(function(i){
   return '<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #333"><span>'+i.nome+'<br><small>'+i.data+'</small></span><b style="color:'+(i.valor>=0?'#4ade80':'#f87171')+'">'+(i.valor>=0?'+':'')+i.valor.toLocaleString('pt-BR')+'</b></div>';
  }).join(''):'<div>Nada ainda</div>');
 }
 var d=atualizarTarefas(divs());
 var ativos=d.filter(function(div){return div.contrato&&div.contrato!=='-'});
 var cards=document.getElementById('ox-contrato-cards');
 if(!ativos.length){if(cards)cards.remove();return}
 if(!cards){cards=document.createElement('div');cards.id='ox-contrato-cards'}
 var titulo=[].slice.call(document.querySelectorAll('h1,h2,h3,div')).filter(function(e){return e.children.length===0&&e.textContent.indexOf('Minhas Divis')>=0&&e.offsetParent!==null}).pop();
 if(titulo&&titulo.parentNode){if(cards.parentNode!==titulo.parentNode)titulo.parentNode.appendChild(cards)}
 else if(box&&box.parentNode){if(cards.parentNode!==box.parentNode)box.parentNode.insertBefore(cards,box)}
 else if(!cards.parentNode)document.body.appendChild(cards);
 cards.innerHTML=ativos.map(function(div){
  if(!div.tarefas)div.tarefas=[];
  var feitas=(div.tarefasFeitas||[]).filter(Boolean).length;
  var pct=div.tarefas.length?Math.round(feitas/div.tarefas.length*100):0;
  var dias=div.fim?Math.max(0,Math.ceil((new Date(div.fim)-new Date())/86400000)):10;
  var porTarefa=div.tarefas.length?Math.round((Number(div.recompensa)||0)/div.tarefas.length):0;
  return '<div style="background:#0b1e3a;color:#fff;border-radius:16px;padding:16px;margin:12px 0;font-family:Arial">'
  +'<h3 style="margin:0 0 4px">Contrato '+div.tipo+' '+(div.contrato||'')+'</h3>'
  +'<div style="color:#4ade80;font-weight:bold">'+(div.tarefas.length&&feitas===div.tarefas.length?'✅ CONCLUÍDO':'🟢 ATIVO')+' · faltam '+dias+' dia(s)</div>'
  +'<div style="background:#1e3a5f;border-radius:99px;height:16px;margin:10px 0;overflow:hidden"><div style="background:#22c55e;height:100%;width:'+pct+'%"></div></div>'
  +'<b>'+feitas+'/'+div.tarefas.length+' viagens · '+pct+'%</b>'+(div.tarefas.length?'':'<div>Sem tarefas salvas neste contrato. Aceite um novo pra gerar as cargas.</div>')
  +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-top:12px">'
  +div.tarefas.map(function(tarefa,idx){
   var ok=div.tarefasFeitas&&div.tarefasFeitas[idx];
   var cor=ok?'#22c55e':'#eab308';
   return '<div style="border:2px solid '+cor+';border-radius:14px;padding:12px;background:#10294d">'
   +'<div style="font-size:28px">'+(ok?'✅':'🕐')+'</div>'
   +'<b>'+div.tipo+'</b><br>'+String(tarefa).replace('->','→')+'<br>+'+porTarefa.toLocaleString('pt-BR')+' moedas<br>'
   +'<span style="background:'+cor+';color:#000;font-weight:bold;padding:2px 8px;border-radius:99px;font-size:12px">'+(ok?'CONCLUÍDO':'PENDENTE')+'</span></div>';
  }).join('')+'</div></div>';
 }).join('');
}
setInterval(desenhar,1500);
desenhar();
})();