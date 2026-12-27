(function(){
var cidades=['São Paulo','Campinas','Santos','Curitiba','Belo Horizonte','Rio de Janeiro','Goiânia','Brasília','Salvador','Porto Alegre','Florianópolis','Vitória','Uberlândia','Ribeirão Preto','Sorocaba','Joinville'];
var faixas={1:[50,200],2:[200,500],3:[500,1000],4:[1000,2000],5:[2000,4000]};
var nomes={1:'Básica',2:'Regional',3:'Nacional',4:'Pesada',5:'Especial'};
function ofertas(nivel){
  var hoje=new Date().toISOString().slice(0,10);
  var salvo=JSON.parse(localStorage.getItem('contratosOfertas')||'null');
  if(salvo&&salvo.dia===hoje&&salvo.nivel===nivel)return salvo.lista;
  var lista=[],f=faixas[nivel]||faixas[1];
  for(var i=0;i<5;i++){
    var a=cidades[Math.floor(Math.random()*cidades.length)],b=a;
    while(b===a)b=cidades[Math.floor(Math.random()*cidades.length)];
    var km=Math.round(f[0]+Math.random()*(f[1]-f[0]));
    lista.push({origem:a,destino:b,km:km,premio:Math.round(km*(0.6+nivel*0.2))});
  }
  localStorage.setItem('contratosOfertas',JSON.stringify({dia:hoje,nivel:nivel,lista:lista}));
  return lista;
}
window.aceitarContrato=function(i){
  var lista=window._contratosLista||[];
  var c=lista[i]; if(!c)return;
  c.kmInicial=window._contratosKmTotal||0;
  localStorage.setItem('contratoAtivo',JSON.stringify(c));
  renderContratos();
};
window.cancelarContrato=function(){localStorage.removeItem('contratoAtivo');renderContratos();};
window.concluirContrato=async function(){
  var c=JSON.parse(localStorage.getItem('contratoAtivo')||'null'); if(!c)return;
  var r=await sb.from('licencas').insert({dono_id:empUid,nivel:0,preco_pago:-c.premio,status:'premio'});
  if(r.error){alert('Erro ao creditar prêmio: '+r.error.message);return;}
  localStorage.removeItem('contratoAtivo');
  alert('Contrato concluído! +'+c.premio+' moedas.');
  location.reload();
};
async function renderContratos(){
  var sec=document.querySelector('[data-painel=missoes]'); if(!sec)return;
  if(typeof sb==='undefined'||typeof empUid==='undefined'||!empUid){setTimeout(renderContratos,1000);return;}
  var lic=await sb.from('licencas').select('*').eq('dono_id',empUid);
  var nivel=0;(lic.data||[]).forEach(function(l){if(l.status==='ativa'&&l.nivel>nivel)nivel=l.nivel;});
  var vg=await sb.from('viagens').select('*').eq('user_id',empUid);
  var kmTotal=0;(vg.data||[]).forEach(function(v){kmTotal+=Number(v.km_rodado||0);});
  window._contratosKmTotal=kmTotal;
  var html='<h2>📋 Contratos</h2>';
  if(!nivel){html+='<p>Compre uma licença na Loja para liberar contratos.</p>';sec.innerHTML=html;return;}
  html+='<p>Sua licença: <b>'+nomes[nivel]+'</b> | Km total rodado: <b>'+kmTotal.toFixed(0)+' km</b></p>';
  var ativo=JSON.parse(localStorage.getItem('contratoAtivo')||'null');
  if(ativo){
    var feito=Math.max(0,kmTotal-(ativo.kmInicial||0));
    var pct=Math.min(100,Math.round(feito/ativo.km*100));
    html+='<div style="border:2px solid #f5c518;border-radius:12px;padding:16px;margin:12px 0"><h3>🚛 Contrato ativo</h3><p><b>'+ativo.origem+' → '+ativo.destino+'</b></p><p>'+feito.toFixed(0)+' / '+ativo.km+' km ('+pct+'%) | Prêmio: <b>'+ativo.premio+' moedas</b></p><div style="background:#333;border-radius:8px;height:14px"><div style="background:#f5c518;height:14px;border-radius:8px;width:'+pct+'%"></div></div>';
    if(feito>=ativo.km)html+='<p><button onclick="concluirContrato()">✅ Concluir e receber prêmio</button></p>';
    else html+='<p><button onclick="cancelarContrato()">Cancelar contrato</button></p>';
    html+='</div>';
  }
  var lista=ofertas(nivel); window._contratosLista=lista;
  html+='<h3>Viagens disponíveis hoje</h3>';
  lista.forEach(function(c,i){
    html+='<div style="border:1px solid #444;border-radius:12px;padding:16px;margin:12px 0"><p><b>'+c.origem+' → '+c.destino+'</b></p><p>Distância: '+c.km+' km | Prêmio: <b>'+c.premio+' moedas</b></p><button '+(ativo?'disabled':'')+' onclick="aceitarContrato('+i+')">Aceitar contrato</button></div>';
  });
  sec.innerHTML=html;
}
window.renderContratos=renderContratos;
renderContratos();
})();
