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

(function(){
var CIDADES=['Berlin','Hamburg','Munich','Frankfurt','Cologne','Stuttgart','Dortmund','Leipzig','Prague','Vienna','Warsaw','Budapest','Paris','Lyon','Marseille','Brussels','Amsterdam','Rotterdam','Calais','Lille','Milan','Turin','Venice','Zurich','Salzburg','Krakow','Poznan','Wroclaw','Dresden','Nuremberg'];
var CARGAS={
 agricultura:['Tratores','Grãos','Leite','Máquinas Agrícolas','Fertilizante','Feno','Batatas','Trigo'],
 transporte:['Carros','Eletrônicos','Móveis','Peças de Carro','Medicamentos','Bebidas'],
 construcao:['Escavadeira','Cimento','Aço','Madeira','Areia','Tijolos'],
 padrao:['Tratores','Grãos','Escavadeira','Leite','Carros','Máquinas Agrícolas','Aço','Eletrônicos']
};
function norm(s){return (s||'').toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()}
function sortear(arr){return arr[Math.floor(Math.random()*arr.length)]}
function gerarViagens(div){
 var chave=norm(div.tipo||div.nome);
 var lista=CARGAS.padrao;
 Object.keys(CARGAS).forEach(function(k){if(chave.indexOf(k)>=0)lista=CARGAS[k]});
 var viagens=[];
 for(var n=0;n<5;n++){
  var o=sortear(CIDADES),d=sortear(CIDADES);
  while(d===o)d=sortear(CIDADES);
  var km=200+Math.floor(Math.random()*500);
  viagens.push({carga:sortear(lista),origem:o,destino:d,km:km,moedas:km*3,concluida:false});
 }
 return viagens;
}
function atualizar(){
 var divs=[];try{divs=JSON.parse(localStorage.getItem('onixDivisoes')||'[]')}catch(e){}
 var mudou=false;
 divs.forEach(function(div){
  if(!div.contrato)return;
  if(!div.contrato.viagens){div.contrato.viagens=gerarViagens(div);mudou=true}
  var usadas={};
  div.contrato.viagens.forEach(function(v){
   if(v.concluida)return;
   try{(estado.viagens||[]).forEach(function(t,idx){
    if(usadas[idx]||v.concluida)return;
    var depois=!div.contrato.inicio||!t.data_entrega||new Date(t.data_entrega)>=new Date(div.contrato.inicio);
    if(depois&&norm(t.origem)===norm(v.origem)&&norm(t.destino)===norm(v.destino)&&norm(t.carga).indexOf(norm(v.carga).split(' ')[0])>=0){
     v.concluida=true;usadas[idx]=true;mudou=true;
    }
   })}catch(e){}
  });
  var feitas=div.contrato.viagens.filter(function(v){return v.concluida}).length;
  if(feitas===div.contrato.viagens.length&&!div.contrato.bonusPago){
   div.contrato.bonusPago=true;div.contrato.status='concluido';mudou=true;
   var premio=div.contrato.viagens.reduce(function(s,v){return s+v.moedas},0);
   var h=[];try{h=JSON.parse(localStorage.getItem('oxHistorico')||'[]')}catch(e){}
   h.push({nome:'Bônus contrato concluído '+div.nome,valor:-premio,data:new Date().toISOString().slice(0,10)});
   localStorage.setItem('oxHistorico',JSON.stringify(h));
   alert('🎉 Contrato concluído! +'+premio.toLocaleString('pt-BR')+' moedas');
  }
 });
 if(mudou)localStorage.setItem('onixDivisoes',JSON.stringify(divs));
 desenhar(divs);
}
function desenhar(divs){
 var ativos=divs.filter(function(d){return d.contrato&&d.contrato.viagens});
 var box=document.getElementById('ox-contrato-cards');
 if(!ativos.length){if(box)box.remove();return}
 if(!box){
  box=document.createElement('div');box.id='ox-contrato-cards';
  var hist=document.getElementById('ox-historico');
  if(hist&&hist.parentNode)hist.parentNode.insertBefore(box,hist);
  else document.body.appendChild(box);
 }
 box.innerHTML=ativos.map(function(div){
  var vs=div.contrato.viagens;
  var feitas=vs.filter(function(v){return v.concluida}).length;
  var pct=Math.round(feitas/vs.length*100);
  var dias=div.contrato.fim?Math.max(0,Math.ceil((new Date(div.contrato.fim)-new Date())/86400000)):10;
  return '<div style="background:#0b1e3a;color:#fff;border-radius:16px;padding:16px;margin:12px 0;font-family:Arial">'
  +'<h3 style="margin:0 0 4px">Contrato '+div.nome+' '+(div.contrato.nome||'')+'</h3>'
  +'<div style="color:#4ade80;font-weight:bold">'+(feitas===vs.length?'✅ CONCLUÍDO':'🟢 ATIVO')+' · faltam '+dias+' dia(s)</div>'
  +'<div style="background:#1e3a5f;border-radius:99px;height:16px;margin:10px 0;overflow:hidden"><div style="background:#22c55e;height:100%;width:'+pct+'%"></div></div>'
  +'<b>'+feitas+'/'+vs.length+' viagens · '+pct+'%</b>'
  +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-top:12px">'
  +vs.map(function(v){
   var cor=v.concluida?'#22c55e':'#eab308';
   return '<div style="border:2px solid '+cor+';border-radius:14px;padding:12px;background:#10294d">'
   +'<div style="font-size:28px">'+(v.concluida?'✅':'🕐')+'</div>'
   +'<b>'+v.carga+'</b><br>'+v.origem+' → '+v.destino+'<br>'+v.km+' km · +'+v.moedas.toLocaleString('pt-BR')+' moedas<br>'
   +'<span style="background:'+cor+';color:#000;font-weight:bold;padding:2px 8px;border-radius:99px;font-size:12px">'+(v.concluida?'CONCLUÍDO':'PENDENTE')+'</span></div>';
  }).join('')+'</div></div>';
 }).join('');
}
setInterval(atualizar,1500);
atualizar();
})();
