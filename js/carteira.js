(function(){
var PRECOS={};
function hist(){try{return JSON.parse(localStorage.getItem('oxHistorico')||'[]')}catch(e){return[]}}
function salvarHist(h){localStorage.setItem('oxHistorico',JSON.stringify(h))}
function ganhos(){
  var lista=[],total=0;
  try{(estado.viagens||[]).forEach(function(t){
    var m=(typeof moedasViagem==='function')?moedasViagem(t):0;
    total+=m;
    lista.push({nome:'Viagem '+(t.origem||'')+' → '+(t.destino||''),valor:m,data:(t.data||'').slice(0,10)});
  })}catch(e){}
  return {total:total,lista:lista};
}
function gastos(){return hist().reduce(function(s,h){return s+h.valor},0)}
function saldo(){return ganhos().total-gastos()}
function registrar(nome,valor){
  var h=hist();
  h.push({nome:nome,valor:valor,data:new Date().toISOString().slice(0,10)});
  salvarHist(h);desenharCarteira();
}
function desenharCarteira(){
  var el=document.getElementById('cv-moedas');
  if(el)el.textContent=saldo().toLocaleString('pt-BR');
  var box=document.getElementById('ox-historico');
  if(!box&&el){
    box=document.createElement('div');box.id='ox-historico';
    box.style.cssText='margin-top:12px;background:#111827;color:#fff;border-radius:12px;padding:14px;font-family:Arial';
    el.closest('div').parentNode.appendChild(box);
  }
  if(box){
    var itens=ganhos().lista.concat(hist().map(function(h){
      return {nome:h.nome,valor:-h.valor,data:h.data};
    })).sort(function(a,b){return b.data.localeCompare(a.data)});
    box.innerHTML='<b>Histórico</b>'+(itens.length?itens.map(function(i){
      return '<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #333"><span>'+i.nome+'<br><small>'+i.data+'</small></span><b style="color:'+(i.valor>=0?'#4ade80':'#f87171')+'">'+(i.valor>=0?'+':'')+i.valor.toLocaleString('pt-BR')+'</b></div>';
    }).join(''):'<div>Nada ainda</div>');
  }
  var badge=document.getElementById('ox-contratos-ativos');
  if(!badge){
    badge=document.createElement('div');badge.id='ox-contratos-ativos';
    badge.style.cssText='position:fixed;left:12px;bottom:12px;z-index:99998;background:#14532d;color:#fff;padding:10px 14px;border-radius:12px;font-family:Arial;display:none';
    document.body.appendChild(badge);
  }
  var divs=[];try{divs=JSON.parse(localStorage.getItem('onixDivisoes')||'[]')}catch(e){}
  var ativos=divs.filter(function(d){return d.contrato&&d.contrato.fim&&new Date(d.contrato.fim)>new Date()});
  badge.style.display=ativos.length?'block':'none';
  badge.innerHTML=ativos.map(function(d){
    var dias=Math.ceil((new Date(d.contrato.fim)-new Date())/86400000);
    return '🟢 <b>'+d.nome+'</b>: '+d.contrato.nome+' ATIVO, faltam '+dias+' dia(s), termina em '+d.contrato.fim.slice(0,10);
  }).join('<br>');
}
var novoOriginal=window.oxDivNovo;
window.oxDivNovo=function(){
  var sel=document.getElementById('oxDivTipo');
  var nome=(document.getElementById('oxDivNome').value||'').trim();
  var preco=sel?Number(sel.value):0;
  var tipo=sel?sel.options[sel.selectedIndex].text:'';
  if(preco>saldo()){alert('Moedas insuficientes. Custa '+preco.toLocaleString('pt-BR')+' e você tem '+saldo().toLocaleString('pt-BR'));return}
  novoOriginal();
  registrar('Compra da divisão '+(nome||tipo)+' ('+tipo+')',preco);
};
var aceitarOriginal=window.oxDivAceitar;
window.oxDivAceitar=function(i,j){
  aceitarOriginal(i,j);
  var divs=JSON.parse(localStorage.getItem('onixDivisoes')||'[]');
  if(divs[i]&&divs[i].contrato){
    var ini=new Date();
    divs[i].contrato.inicio=ini.toISOString();
    divs[i].contrato.fim=new Date(ini.getTime()+10*86400000).toISOString();
    divs[i].contrato.prazoDias=10;
    divs[i].contrato.status='ativo';
    localStorage.setItem('onixDivisoes',JSON.stringify(divs));
    alert('Contrato ATIVO por 10 dias. Termina em '+divs[i].contrato.fim.slice(0,10));
  }
  desenharCarteira();
};
setInterval(desenharCarteira,1000);
desenharCarteira();
})();
