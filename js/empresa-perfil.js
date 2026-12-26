(function(){
var feito="";
function esc(s){return String(s||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function fmt(n){return Math.round(n).toLocaleString("pt-BR")}
function card(t,c){return '<div style="background:#161616;border:1px solid #262626;border-radius:16px;padding:18px"><div style="color:#ffa00a;font-weight:800;letter-spacing:1.5px;font-size:13px;margin-bottom:14px">'+t+'</div>'+c+'</div>'}
function aba(nome,rotulo,ativa){return '<span data-aba="'+nome+'" style="cursor:pointer;padding-bottom:10px;'+(ativa?'color:#ffa00a;border-bottom:3px solid #ffa00a':'color:#888')+'">'+rotulo+'</span>'}
async function montar(){
  var box=document.getElementById("empresa-minha");
  if(!box||typeof empDados==="undefined"||!empDados.minha)return;
  var m=empDados.minha;
  if(document.getElementById("emp-perfil-novo"))return;
  feito=m.id;
  var souDono=!!(empDados.minha&&m&&m.id===empDados.minha.id);
  var fund=m.criado_em?new Date(m.criado_em).toLocaleDateString("pt-BR"):"-";
  var banner=(m.banner_url||m.logo_url)?'background:url('+esc(m.banner_url||m.logo_url)+') center/cover':'background:linear-gradient(120deg,#1a1a1a,#3a2400)';
  var logo=m.logo_url?'<img src="'+esc(m.logo_url)+'" style="width:110px;height:110px;border-radius:50%;object-fit:cover;border:4px solid #0d0d0d;background:#222">':'<div style="width:110px;height:110px;border-radius:50%;background:#ffa00a;display:flex;align-items:center;justify-content:center;font-size:48px;font-weight:900;color:#111;border:4px solid #0d0d0d">'+esc((m.nome||"?")[0])+'</div>';
  var btn="border:none;border-radius:10px;padding:10px 18px;font-weight:700;cursor:pointer";
  var botoes=souDono
    ?'<button id="ep-editar" style="'+btn+';background:#ffa00a;color:#111">✏️ Editar perfil</button>'
    :'<button style="'+btn+';background:#ffa00a;color:#111">＋ Seguir</button><button style="'+btn+';background:#222;color:#fff;border:1px solid #333">Pedir para entrar</button>';
  if(m.discord_convite)botoes+='<a href="'+esc(m.discord_convite)+'" target="_blank" style="'+btn+';background:#5865F2;color:#fff;text-decoration:none">Discord</a>';
  var topo='<div style="'+banner+';height:190px;border-radius:16px 16px 0 0;position:relative"><div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent,#0d0d0d);border-radius:16px 16px 0 0"></div></div>'
    +'<div style="display:flex;flex-wrap:wrap;gap:16px;align-items:flex-end;padding:0 22px;margin-top:-55px;position:relative">'+logo
    +'<div style="flex:1;min-width:200px;padding-bottom:6px"><h2 style="margin:0;color:#fff;font-size:28px">'+esc(m.nome)+' <span style="font-size:13px;background:#14532d;color:#4ade80;padding:4px 12px;border-radius:20px;vertical-align:middle">'+(m.recrutando===false?'&#9679; Fechado':'&#9679; Recrutando')+'</span></h2>'
    +'<div style="color:#aaa;margin-top:4px">Seguidores: <b style="color:#fff">0</b> &nbsp;·&nbsp; Funcionários: <b style="color:#fff" id="ep-func">...</b></div>'
    +'<div style="color:#888;font-size:13px;margin-top:4px">📅 Fundada em '+fund+(m.pais?' &nbsp;·&nbsp; 🌎 '+esc(m.pais):"")+'</div>'
    +'<div id="ep-nivel" style="margin-top:10px;max-width:340px"></div></div>'
    +'<div style="display:flex;gap:10px;padding-bottom:6px;flex-wrap:wrap">'+botoes+'</div></div>'
    +(m.descricao?'<p style="color:#ccc;padding:14px 22px 0;margin:0">'+esc(m.descricao)+'</p>':"")
    +'<div id="ep-abas" style="display:flex;gap:22px;padding:18px 22px 0;border-bottom:1px solid #262626;font-weight:700">'
    +aba("visao","Visão geral",1)+aba("func","Funcionários")+aba("viagens","Viagens")+aba("ranking","Ranking")+'</div>';
  var regras='<div style="color:#ddd;line-height:2.2">🚛 <b>ETS2</b> <span style="background:#14532d;color:#4ade80;padding:2px 10px;border-radius:20px;font-size:12px;font-weight:700">Modo caminhão</span><br>🚚 <b>ATS</b> <span style="background:#14532d;color:#4ade80;padding:2px 10px;border-radius:20px;font-size:12px;font-weight:700">Modo caminhão</span><br><span style="color:#888">LIMITES:</span> Sem limite de velocidade</div>';
  function stat(id,rot,un){return '<div style="background:#1c1c1c;border-radius:12px;padding:14px"><div style="color:#888;font-size:12px">'+rot+'</div><div style="color:#fff;font-size:22px;font-weight:800" id="'+id+'">...</div><div style="color:#888;font-size:12px">'+un+'</div></div>'}
  var stats='<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;text-align:center">'
    +stat("ep-ets-km","ETS2 DISTÂNCIA","km")+stat("ep-ets-n","ETS2 ENTREGAS","viagens")
    +stat("ep-ats-km","ATS DISTÂNCIA","km")+stat("ep-ats-n","ATS ENTREGAS","viagens")+'</div>';
  var visao='<div id="ep-painel-visao"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;padding:18px 22px 0">'
    +card("REGRAS DA EMPRESA",regras)+card("ESTATÍSTICAS",stats)+'</div>'
    +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;padding:14px 22px 0">'
    +card("🏆 TROFÉUS",'<div style="color:#777">Nenhum troféu ainda. Vença o ranking do mês para conquistar o primeiro!</div>')
    +card("💎 SELOS DE APOIADOR",'<div style="color:#777">Nenhum selo ainda. Em breve na Loja Onix.</div>')
    +'</div></div>';
  function painel(nome){return '<div id="ep-painel-'+nome+'" style="display:none;padding:18px 22px 0"><div style="color:#888">Carregando...</div></div>'}
  var html='<div id="emp-perfil-novo" style="background:#0d0d0d;border:1px solid #262626;border-radius:16px;padding-bottom:22px;margin-bottom:24px">'
    +topo+visao+painel("func")+painel("viagens")+painel("ranking")+'</div>';
  box.insertAdjacentHTML("afterbegin",html);
  document.querySelectorAll("#ep-abas [data-aba]").forEach(function(el){
    el.onclick=function(){
      document.querySelectorAll("#ep-abas [data-aba]").forEach(function(x){x.style.color="#888";x.style.borderBottom="none"});
      el.style.color="#ffa00a";el.style.borderBottom="3px solid #ffa00a";
      ["visao","func","viagens","ranking"].forEach(function(n){
        document.getElementById("ep-painel-"+n).style.display=(n===el.dataset.aba)?"block":"none";
      });
    };
  });
  var ed=document.getElementById("ep-editar");
  if(ed)ed.onclick=function(){var alvo=document.getElementById("emp-edit-nome");if(alvo){alvo.scrollIntoView({behavior:"smooth",block:"center"});alvo.focus()}};
  try{
    var rp=await sb.from("perfis").select("*").eq("empresa_id",m.id);
    var perfis=rp.data||[];
    document.getElementById("ep-func").textContent=perfis.length;
    var ids=perfis.map(function(p){return p.id}).filter(Boolean);
    if(m.dono_id&&ids.indexOf(m.dono_id)<0)ids.push(m.dono_id);
    var rv=await sb.from("viagens").select("*").in("user_id",ids).order("criado_em",{ascending:false});
    var vs=rv.data||[];
    function soma(j){var f=vs.filter(function(v){return String(v.jogo||"").toUpperCase().indexOf(j)>-1});return[f.reduce(function(a,v){return a+(+v.km_rodado||0)},0),f.length]}
    var e=soma("ETS"),a=soma("ATS"),total=e[0]+a[0];
    document.getElementById("ep-ets-km").textContent=fmt(e[0]);document.getElementById("ep-ets-n").textContent=e[1];
    document.getElementById("ep-ats-km").textContent=fmt(a[0]);document.getElementById("ep-ats-n").textContent=a[1];
    var nivel=Math.floor(Math.sqrt(total/5000))+1;
    var base=Math.pow(nivel-1,2)*5000, prox=Math.pow(nivel,2)*5000;
    var pct=Math.min(100,Math.round((total-base)/(prox-base)*100));
    document.getElementById("ep-nivel").innerHTML='<div style="display:flex;justify-content:space-between;color:#aaa;font-size:12px"><span>⭐ <b style="color:#ffa00a">Nível '+nivel+'</b></span><span>'+fmt(total)+' / '+fmt(prox)+' km</span></div>'
      +'<div style="background:#262626;border-radius:20px;height:10px;margin-top:5px;overflow:hidden"><div style="background:linear-gradient(90deg,#ffa00a,#ff8000);height:100%;width:'+pct+'%"></div></div>'
      +'<div style="color:#777;font-size:11px;margin-top:4px">Faltam '+fmt(prox-total)+' km pro Nível '+(nivel+1)+'</div>';
    var porUser={};
    vs.forEach(function(v){porUser[v.user_id]=porUser[v.user_id]||{km:0,n:0};porUser[v.user_id].km+=(+v.km_rodado||0);porUser[v.user_id].n++});
    function nomeDe(id){var p=perfis.find(function(x){return x.id===id});return p?p.nome:"Motorista"}
    function avatarDe(p){return p.avatar_url?'<img src="'+esc(p.avatar_url)+'" style="width:46px;height:46px;border-radius:50%;object-fit:cover">':'<div style="width:46px;height:46px;border-radius:50%;background:#ffa00a;color:#111;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:19px">'+esc((p.nome||"?")[0])+'</div>'}
    var ordenados=perfis.slice().sort(function(x,y){return ((porUser[y.id]||{}).km||0)-((porUser[x.id]||{}).km||0)});
    document.getElementById("ep-painel-func").innerHTML=ordenados.map(function(p){
      var s=porUser[p.id]||{km:0,n:0};
      return '<div style="display:flex;align-items:center;gap:14px;background:#161616;border:1px solid #262626;border-radius:14px;padding:12px 16px;margin-bottom:10px">'+avatarDe(p)
        +'<div style="flex:1"><div style="color:#fff;font-weight:700">'+esc(p.nome)+(p.id===m.dono_id?' 👑':'')+'</div>'
        +'<div style="color:#888;font-size:13px">'+esc(p.divisao||"Motorista")+(p.pais?' · '+esc(p.pais):"")+'</div></div>'
        +'<div style="text-align:right"><div style="color:#ffa00a;font-weight:800">'+fmt(s.km)+' km</div><div style="color:#888;font-size:12px">'+s.n+' viagens</div></div></div>';
    }).join("")||'<div style="color:#888">Nenhum funcionário ainda.</div>';
    document.getElementById("ep-painel-viagens").innerHTML=vs.slice(0,20).map(function(v){
      var d=v.data_entrega?new Date(v.data_entrega).toLocaleDateString("pt-BR"):"";
      return '<div style="display:flex;align-items:center;gap:14px;background:#161616;border:1px solid #262626;border-radius:14px;padding:12px 16px;margin-bottom:10px">'
        +'<div style="font-size:24px">'+(String(v.jogo||"").toUpperCase().indexOf("ATS")>-1?"🚚":"🚛")+'</div>'
        +'<div style="flex:1"><div style="color:#fff;font-weight:700">'+esc(v.origem||"?")+' → '+esc(v.destino||"?")+'</div>'
        +'<div style="color:#888;font-size:13px">'+esc(nomeDe(v.user_id))+(v.carga?' · '+esc(v.carga):"")+(d?' · '+d:"")+'</div></div>'
        +'<div style="color:#ffa00a;font-weight:800">'+fmt(v.km_rodado||0)+' km</div></div>';
    }).join("")||'<div style="color:#888">Nenhuma viagem ainda.</div>';
    var medalhas=["🥇","🥈","🥉"];
    document.getElementById("ep-painel-ranking").innerHTML=ordenados.map(function(p,i){
      var s=porUser[p.id]||{km:0,n:0};
      return '<div style="display:flex;align-items:center;gap:14px;background:#161616;border:1px solid '+(i===0?"#ffa00a":"#262626")+';border-radius:14px;padding:12px 16px;margin-bottom:10px">'
        +'<div style="font-size:22px;width:36px;text-align:center">'+(medalhas[i]||(i+1)+"º")+'</div>'+avatarDe(p)
        +'<div style="flex:1;color:#fff;font-weight:700">'+esc(p.nome)+'</div>'
        +'<div style="text-align:right"><div style="color:#ffa00a;font-weight:800">'+fmt(s.km)+' km</div><div style="color:#888;font-size:12px">'+s.n+' viagens</div></div></div>';
    }).join("")||'<div style="color:#888">Sem dados ainda.</div>';
  }catch(err){console.log(err)}
}
setInterval(montar,800);
})();

// Etapa 2: campos de banner e recrutamento nas configuracoes do dono
(function(){
function injetar(){
  if(typeof empDados==="undefined"||!empDados.minha)return;
  var m=empDados.minha;
  if(!empDados.minha||m.id!==empDados.minha.id)return;
  var nome=document.getElementById("emp-edit-nome");
  if(!nome||document.getElementById("ep-config"))return;
  var div=document.createElement("div");
  div.id="ep-config";
  div.style.cssText="margin-top:18px;background:#161616;border:1px solid #262626;border-radius:14px;padding:16px";
  div.innerHTML='<div style="color:#ffa00a;font-weight:800;letter-spacing:1px;margin-bottom:12px">PERFIL PÚBLICO</div>'
    +'<label style="color:#aaa;font-size:13px">URL do banner (imagem de capa)</label>'
    +'<input id="ep-banner" placeholder="https://..." value="'+(m.banner_url||"")+'" style="width:100%;margin:6px 0 14px;padding:10px;border-radius:10px;border:1px solid #333;background:#0d0d0d;color:#fff;box-sizing:border-box">'
    +'<label style="color:#ddd;display:flex;gap:8px;align-items:center;justify-content:flex-start;cursor:pointer"><input type="checkbox" id="ep-recrutando" style="width:auto;flex:none;margin:0" '+(m.recrutando===false?"":"checked")+'> 🟢 Recrutando novos motoristas</label>'
    +'<button id="ep-salvar" style="margin-top:14px;border:none;border-radius:10px;padding:10px 18px;font-weight:700;cursor:pointer;background:#ffa00a;color:#111">Salvar perfil público</button>'
    +'<span id="ep-msg" style="margin-left:10px;color:#4ade80"></span>';
  nome.parentNode.insertBefore(div,nome.nextSibling);
  document.getElementById("ep-salvar").onclick=async function(){
    var dados={banner_url:document.getElementById("ep-banner").value.trim()||null,recrutando:document.getElementById("ep-recrutando").checked};
    var r=await sb.from("empresas").update(dados).eq("id",m.id);
    document.getElementById("ep-msg").textContent=r.error?("Erro: "+r.error.message):"Salvo! Atualiza a página ✅";
    if(!r.error){m.banner_url=dados.banner_url;m.recrutando=dados.recrutando}
  };
}
setInterval(injetar,800);
})();
