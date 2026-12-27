import { sb } from './js/supabase.js';
var cidades=['Berlim','Munique','Hamburgo','Frankfurt','Colônia','Paris','Lyon','Marselha','Bordeaux','Lille','Madri','Barcelona','Valência','Sevilha','Bilbau','Roma','Milão','Nápoles','Turim','Veneza','Amsterdã','Roterdã','Bruxelas','Luxemburgo','Viena','Salzburgo','Praga','Varsóvia','Cracóvia','Budapeste','Bucareste','Sófia','Atenas','Istambul','Londres','Manchester','Liverpool','Edimburgo','Cardiff','Oslo','Estocolmo','Copenhague','Helsinque','Lisboa','Porto','Zurique','Genebra','Bratislava','Liubliana','Zagreb','Belgrado','Tirana','Skopje'];
var faixas={1:[50,200],2:[200,500],3:[500,1000],4:[1000,2000],5:[2000,4000]};
var nomes={1:'Básica',2:'Regional',3:'Nacional',4:'Pesada',5:'Especial'};
var empUid=null, kmTotal=0, nivel=0;
function ofertas(){
  var hoje=new Date().toISOString().slice(0,10);
  var salvo=JSON.parse(localStorage.getItem('contratosOfertasETS')||'null');
  if(salvo&&salvo.dia===hoje&&salvo.nivel===nivel)return salvo.lista;
  var lista=[],f=faixas[nivel]||faixas[1];
  for(var i=0;i<5;i++){
    var a=cidades[Math.floor(Math.random()*cidades.length)],b=a;
    while(b===a)b=cidades[Math.floor(Math.random()*cidades.length)];
    var km=Math.round(f[0]+Math.random()*(f[1]-f[0]));
    lista.push({origem:a,destino:b,km:km,premio:Math.round(km*(0.6+nivel*0.2))});
  }
  localStorage.setItem('contratosOfertasETS',JSON.stringify({dia:hoje,nivel:nivel,lista:lista}));
  return lista;
}
window.aceitarContrato=function(i){
  var c=(window._contratosLista||[])[i]; if(!c)return;
  c.kmInicial=kmTotal;
  localStorage.setItem('contratoAtivoETS',JSON.stringify(c));
  desenhar();
};
window.cancelarContrato=function(){localStorage.removeItem('contratoAtivoETS');desenhar();};
window.concluirContrato=async function(){
  var c=JSON.parse(localStorage.getItem('contratoAtivoETS')||'null'); if(!c)return;
  var r=await sb.from('licencas').insert({dono_id:empUid,nivel:0,preco_pago:-c.premio,status:'premio'});
  if(r.error){alert('Erro ao creditar prêmio: '+r.error.message);return;}
  localStorage.removeItem('contratoAtivoETS');
  alert('Contrato concluído! +'+c.premio+' moedas.');
  location.reload();
};
function desenhar(){
  var box=document.getElementById('contratos-box'); if(!box)return;
  var html='<h3>📋 Contratos ('+nomes[nivel]+')</h3><p>Km total rodado: <b>'+kmTotal.toFixed(0)+' km</b></p>';
  var ativo=JSON.parse(localStorage.getItem('contratoAtivoETS')||'null');
  if(ativo){
    var feito=Math.max(0,kmTotal-(ativo.kmInicial||0));
    var pct=Math.min(100,Math.round(feito/ativo.km*100));
    html+='<div style="border:2px solid #f5c518;border-radius:12px;padding:14px;margin:10px 0"><b>🚛 '+ativo.origem+' → '+ativo.destino+'</b><p>'+feito.toFixed(0)+' / '+ativo.km+' km ('+pct+'%) | Prêmio: <b>'+ativo.premio+' moedas</b></p><div style="background:#333;border-radius:8px;height:14px"><div style="background:#f5c518;height:14px;border-radius:8px;width:'+pct+'%"></div></div>';
    html+= feito>=ativo.km ? '<p><button onclick="concluirContrato()">✅ Concluir e receber prêmio</button></p>' : '<p><button onclick="cancelarContrato()">Cancelar contrato</button></p>';
    html+='</div>';
  }
  var lista=ofertas(); window._contratosLista=lista;
  lista.forEach(function(c,i){
    html+='<div style="border:1px solid #444;border-radius:12px;padding:14px;margin:10px 0"><b>'+c.origem+' → '+c.destino+'</b><p>'+c.km+' km | Prêmio: <b>'+c.premio+' moedas</b></p><button '+(ativo?'disabled':'')+' onclick="aceitarContrato('+i+')">Aceitar contrato</button></div>';
  });
  box.innerHTML=html;
}
async function iniciar(){
  var u=await sb.auth.getUser();
  if(!u.data||!u.data.user){setTimeout(iniciar,1500);return;}
  empUid=u.data.user.id;
  var lic=await sb.from('licencas').select('*').eq('dono_id',empUid);
  (lic.data||[]).forEach(function(l){if(l.nivel>nivel)nivel=l.nivel;});
  if(!nivel)nivel=1;
  var vg=await sb.from('viagens').select('*').eq('user_id',empUid);
  (vg.data||[]).forEach(function(v){kmTotal+=Number(v.km_rodado||0);});
  var timer=setInterval(function(){
    if(document.getElementById('contratos-box')){clearInterval(timer);return;}
    var alvo=[...document.querySelectorAll('h1,h2,h3,h4')].find(function(e){return /de Contrato|Como funcionam/i.test(e.textContent);});
    if(!alvo)return;
    var box=document.createElement('div');
    box.id='contratos-box';
    box.style.cssText='margin-top:20px;text-align:left';
    alvo.parentElement.appendChild(box);
    desenhar();
  },800);
}
iniciar();
