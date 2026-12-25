import { sb } from "./supabase.js?v=2";
let R={aba:"empresas",periodo:"mensal",jogo:"todos",divisao:"todas",mes:new Date(),dados:null};
const MESES=["Janeiro","Fevereiro","Marco","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt=n=>Math.round(n).toLocaleString("pt-BR");
function css(){ if(document.getElementById("rk-css"))return; const st=document.createElement("style"); st.id="rk-css";
st.textContent=`.rk-filtros{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0}
.rk-btn{padding:8px 16px;border-radius:999px;border:1px solid #2b3a55;background:#101a2e;color:#cfe0ff;cursor:pointer;font-weight:600}
.rk-btn.on{background:#f5b301;color:#111;border-color:#f5b301}
.rk-mes{display:flex;align-items:center;gap:14px;justify-content:center;font-size:20px;font-weight:800;margin:6px 0}
.rk-podio{display:flex;align-items:flex-end;justify-content:center;gap:18px;margin:26px 0;flex-wrap:wrap}
.rk-card{text-align:center;width:190px}
.rk-logo{width:96px;height:96px;border-radius:50%;object-fit:cover;margin:0 auto;background:#1b2a47;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:800;color:#f5b301;border:3px solid #8a93a6}
.rk-p1 .rk-logo{width:132px;height:132px;border-color:#f5b301;box-shadow:0 0 26px #f5b30166}
.rk-p2 .rk-logo{border-color:#c0c8d8}.rk-p3 .rk-logo{border-color:#cd7f32}
.rk-pos{font-size:26px}.rk-nome{font-weight:800;font-size:18px;margin-top:8px}
.rk-sub{opacity:.75;font-size:13px}.rk-km{color:#2ee6a8;font-weight:800;margin-top:4px}
.rk-base{margin-top:10px;border-radius:10px 10px 0 0;background:linear-gradient(#22355a,#141f38);display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:900;color:#f5b301}
.rk-p1 .rk-base{height:110px}.rk-p2 .rk-base{height:76px}.rk-p3 .rk-base{height:56px}
.rk-tab{width:100%;border-collapse:collapse}.rk-tab td,.rk-tab th{padding:10px;border-bottom:1px solid #22304d;text-align:left}
.rk-mini{width:34px;height:34px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-right:8px;background:#1b2a47}`;
document.head.appendChild(st); }
function logoDe(x,cls){ const u=x.logo_url||x.logo||x.brasao_url||x.avatar_url||x.foto_url;
 return u?`<img class="${cls}" src="${esc(u)}">`:`<div class="${cls}">${esc((x.nome||"?")[0].toUpperCase())}</div>`; }
function filtrar(){ const d=R.dados; const perfis={}; d.perfis.forEach(p=>perfis[p.id]=p);
 const emps={}; d.empresas.forEach(e=>emps[e.id]=e);
 let vs=d.viagens.filter(v=>{ const dt=new Date(v.created_at||v.data||v.criado_em||0);
   if(R.periodo==="mensal"&&(dt.getMonth()!==R.mes.getMonth()||dt.getFullYear()!==R.mes.getFullYear()))return false;
   if(R.periodo==="anual"&&dt.getFullYear()!==R.mes.getFullYear())return false;
   if(R.jogo!=="todos"&&!String(v.jogo||"").toUpperCase().includes(R.jogo))return false;
   const p=perfis[v.user_id]; if(R.divisao!=="todas"&&(!p||p.divisao!==R.divisao))return false;
   return true; });
 const mapa={};
 vs.forEach(v=>{ const p=perfis[v.user_id]; if(!p)return;
   let chave,item;
   if(R.aba==="empresas"){ if(!p.empresa_id||!emps[p.empresa_id])return; chave=p.empresa_id;
     item=mapa[chave]||(mapa[chave]={...emps[p.empresa_id],entregas:0,km:0,pag:0,sub:""}); }
   else{ chave=v.user_id; const emp=p.empresa_id&&emps[p.empresa_id]?emps[p.empresa_id].nome:(p.empresa||"Sem empresa");
     item=mapa[chave]||(mapa[chave]={nome:p.nome||"Motorista",logo_url:p.avatar_url||p.foto_url,entregas:0,km:0,pag:0,sub:emp+" · "+(p.divisao||"")}); }
   item.entregas++; item.km+=Number(v.km_rodado)||0; item.pag+=Number(v.pagamento)||0; });
 return Object.values(mapa).sort((a,b)=>b.km-a.km); }
function desenhar(){ const alvo=document.getElementById("rk-raiz"); if(!alvo)return;
 const divisoes=[...new Set(R.dados.perfis.map(p=>p.divisao).filter(Boolean))];
 const btn=(grupo,valor,rot)=>`<button class="rk-btn ${R[grupo]===valor?"on":""}" onclick="rkSet('${grupo}','${valor}')">${rot}</button>`;
 const lista=filtrar(); const ordem=[lista[1],lista[0],lista[2]].filter(Boolean);
 const classes=lista.length>1?["rk-p2","rk-p1","rk-p3"]:["rk-p1"];
 const medalhas=lista.length>1?["🥈","👑","🥉"]:["👑"];
 const posicoes=lista.length>1?[2,1,3]:[1];
 alvo.innerHTML=`
 <div class="rk-filtros">${btn("aba","empresas","🏢 Empresas")}${btn("aba","motoristas","🚛 Motoristas")}</div>
 <div class="rk-filtros">${btn("periodo","mensal","Mensal")}${btn("periodo","anual","Anual")}
 ${btn("jogo","todos","Todos")}${btn("jogo","ETS","ETS2")}${btn("jogo","ATS","ATS")}
 ${btn("divisao","todas","Todas divisões")}${divisoes.map(x=>btn("divisao",x,esc(x))).join("")}</div>
 <div class="rk-mes"><button class="rk-btn" onclick="rkMes(-1)">◀</button>
 <span>${R.periodo==="mensal"?MESES[R.mes.getMonth()]+" ":""}${R.mes.getFullYear()}</span>
 <button class="rk-btn" onclick="rkMes(1)">▶</button></div>
 ${lista.length?`<div class="rk-podio">${ordem.map((x,i)=>`
   <div class="rk-card ${classes[i]}"><div class="rk-pos">${medalhas[i]}</div>${logoDe(x,"rk-logo")}
   <div class="rk-nome">${esc(x.nome)}</div>${x.sub?`<div class="rk-sub">${esc(x.sub)}</div>`:""}
   <div class="rk-km">${fmt(x.km)} km</div><div class="rk-sub">${x.entregas} entrega(s) · € ${fmt(x.pag)}</div>
   <div class="rk-base">${posicoes[i]}</div></div>`).join("")}</div>
 <table class="rk-tab"><tr><th>#</th><th>${R.aba==="empresas"?"Empresa":"Motorista"}</th><th>Entregas</th><th>Distância</th><th>Moedas</th></tr>
 ${lista.map((x,i)=>`<tr><td>${i+1}º</td><td>${logoDe(x,"rk-mini")}${esc(x.nome)}${x.sub?` <span class="rk-sub">${esc(x.sub)}</span>`:""}</td>
 <td>${x.entregas}</td><td>${fmt(x.km)} km</td><td>€ ${fmt(x.pag)}</td></tr>`).join("")}</table>`
 :`<p style="text-align:center;opacity:.7">Nenhuma viagem nesse período/filtro.</p>`}`; }
window.rkSet=(g,v)=>{R[g]=v;desenhar();};
window.rkMes=n=>{R.mes=new Date(R.mes.getFullYear(),R.mes.getMonth()+(R.periodo==="anual"?n*12:n),1);desenhar();};
export async function carregarRanking(){ css();
 const sec=document.getElementById("ranking-vazio")?.closest("section")||document.getElementById("ranking-vazio")?.parentElement;
 if(!sec)return;
 if(!document.getElementById("rk-raiz")){ const h=sec.querySelector("h1,h2"); sec.innerHTML=(h?h.outerHTML:"<h2>Classificação</h2>")+'<div id="rk-raiz">Carregando...</div>'; }
 const [v,p,e]=await Promise.all([sb.from("viagens").select("*"),
   sb.from("perfis").select("*"),sb.from("empresas").select("*")]);
 R.dados={viagens:v.data||[],perfis:p.data||[],empresas:e.data||[]};
 desenhar(); }

export function calcularDivisao(km) {
  if (km >= 50000) return "Diamante";
  if (km >= 20000) return "Ouro";
  if (km >= 8000) return "Prata";
  return "Bronze";
}
export function desenharRanking(){ if(R.dados) desenhar(); else carregarRanking(); }
export async function atualizarRanking(){ await carregarRanking(); }
