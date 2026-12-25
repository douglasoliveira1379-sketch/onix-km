import { sb } from "./supabase.js?v=2";
let R={cat:"empresas",periodo:"mensal",jogo:"todos",pais:"todos",mes:new Date(),dados:null};
const MESES=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
const BANDEIRAS={Brasil:"🇧🇷",Portugal:"🇵🇹",Espanha:"🇪🇸",Alemanha:"🇩🇪",França:"🇫🇷",Itália:"🇮🇹",Argentina:"🇦🇷",Chile:"🇨🇱",México:"🇲🇽",Jap\u00e3o:"🇯🇵",EUA:"🇺🇸"};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt=n=>Math.round(n).toLocaleString("pt-BR");
const paisDe=x=>(x&&(x.pais||x.country))||"Brasil";
const flag=p=>BANDEIRAS[p]||"🌍";
function css(){ if(document.getElementById("rk2-css"))return; const st=document.createElement("style"); st.id="rk2-css";
st.textContent=`#rk-raiz{max-width:1220px;margin:0 auto;padding:8px 16px 34px;font-family:Inter,system-ui,Arial,sans-serif;color:#f2f5fa}
.rk2-wrap{display:grid;grid-template-columns:215px 1fr;gap:0;background:#0b0f16;border:1px solid #1e2735;border-radius:18px;overflow:hidden}
@media(max-width:820px){.rk2-wrap{grid-template-columns:1fr}.rk2-side{flex-direction:row!important;overflow-x:auto;border-right:none!important}}
.rk2-side{background:#0d121b;border-right:1px solid #1e2735;padding:18px 14px;display:flex;flex-direction:column;gap:4px}
.rk2-side h3{margin:2px 10px 12px;font-size:11px;letter-spacing:4px;color:#8b96a8;font-weight:600}
.rk2-cat{display:flex;align-items:center;gap:13px;padding:13px 14px;border-radius:10px;border:none;background:transparent;color:#dbe3ef;font-weight:600;font-size:15.5px;cursor:pointer;text-align:left;white-space:nowrap;width:100%}
.rk2-cat span{font-size:18px;width:22px;text-align:center}
.rk2-cat:hover{background:#ffffff0f}
.rk2-cat.on{background:linear-gradient(90deg,#ffa00a,#ff8000);color:#fff;box-shadow:0 4px 20px #ff8c004d}
.rk2-main{padding:20px 22px;min-width:0;background:#0b0f16}
.rk2-barra-topo{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;margin-bottom:16px}
.rk2-grupo{display:flex;gap:2px;background:#111826;border:1px solid #232f42;border-radius:12px;padding:4px;flex-wrap:wrap}
.rk2-btn{padding:8px 16px;border-radius:9px;border:none;background:transparent;color:#c7d2e2;cursor:pointer;font-weight:600;font-size:14px}
.rk2-btn:hover{color:#fff}
.rk2-btn.on{background:linear-gradient(90deg,#ffa00a,#ff8000);color:#fff}
.rk2-mes{display:flex;align-items:center;gap:12px;font-size:16px;font-weight:700;color:#c7d2e2;margin:0 0 16px}
.rk2-campeao{display:flex;align-items:center;gap:26px;background:radial-gradient(600px 200px at 20% 50%,#ff8c0026,transparent),linear-gradient(120deg,#1a1206,#10151f 55%);border:1px solid #6b4510;border-radius:16px;padding:26px 28px;margin-bottom:14px;flex-wrap:wrap}
.rk2-um{text-align:center;line-height:1}
.rk2-um b{font-size:64px;font-weight:900;background:linear-gradient(180deg,#ffe9a8,#e8a51c);-webkit-background-clip:text;background-clip:text;color:transparent}
.rk2-um small{display:block;color:#ff8a2a;font-weight:800;letter-spacing:2px;font-size:12px;margin-top:4px}
.rk2-logo{width:54px;height:54px;border-radius:50%;object-fit:cover;background:#16202f;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:800;color:#ff8a2a;border:2px solid #2b3a50;flex:none}
.rk2-campeao .rk2-logo{width:118px;height:118px;border:3px solid #ffa00a;box-shadow:0 0 34px #ff8c0059;font-size:44px}
.rk2-cnome{font-size:29px;font-weight:800;letter-spacing:-.3px}
.rk2-rotulo{font-size:11px;letter-spacing:2px;color:#8b96a8;font-weight:700}
.rk2-ckm{color:#22e07a;font-size:32px;font-weight:900;white-space:nowrap}
.rk2-ckm small{font-size:15px}
.rk2-cent{font-size:32px;font-weight:900;white-space:nowrap}
.rk2-sub{color:#93a2b8;font-size:13px;margin-top:3px}
.rk2-div{width:1px;align-self:stretch;background:#ffffff1f}
.rk2-linha{display:flex;align-items:center;gap:16px;background:#101722;border:1px solid #1e2a3c;border-radius:14px;padding:12px 18px;margin-bottom:9px}
.rk2-pos{font-size:34px;font-weight:900;width:46px;text-align:center;flex:none;color:#d7dee9}
.rk2-pos.p2{color:#e8edf4}.rk2-pos.p3{color:#e08a4e}
.rk2-info{width:250px;flex:none;min-width:0}
@media(max-width:900px){.rk2-info{width:auto;flex:1}.rk2-prog{display:none}}
.rk2-nome{font-weight:700;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rk2-prog{flex:1;height:9px;background:#232f42;border-radius:99px;overflow:hidden}
.rk2-prog i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#ff8000,#ff9a3d)}
.rk2-km{font-weight:800;font-size:17px;white-space:nowrap}
.rk2-km small{color:#93a2b8;font-weight:600}`;
document.head.appendChild(st); }
function logoDe(x){ const u=x.logo_url||x.logo||x.avatar_url||x.foto_url;
 return u?`<img class="rk2-logo" src="${esc(u)}">`:`<div class="rk2-logo">${esc((x.nome||"?")[0].toUpperCase())}</div>`; }
function viagensFiltradas(){ const d=R.dados; const perfis={}; d.perfis.forEach(p=>perfis[p.id]=p);
 return d.viagens.filter(v=>{ const dt=new Date(v.created_at||v.data||v.criado_em||0);
  if(R.periodo==="mensal"&&(dt.getMonth()!==R.mes.getMonth()||dt.getFullYear()!==R.mes.getFullYear()))return false;
  if(R.periodo==="anual"&&dt.getFullYear()!==R.mes.getFullYear())return false;
  if(R.jogo!=="todos"&&!String(v.jogo||"").toUpperCase().includes(R.jogo))return false;
  return true; }).map(v=>({v,p:perfis[v.user_id]})); }
function agrupar(){ const d=R.dados; const emps={}; d.empresas.forEach(e=>emps[e.id]=e);
 const membros={}; d.perfis.forEach(p=>{if(p.empresa_id)membros[p.empresa_id]=(membros[p.empresa_id]||0)+1;});
 if(R.cat==="recordes") return viagensFiltradas().filter(x=>x.p).map(x=>({nome:x.p.nome||"Motorista",
   logo_url:x.p.avatar_url,pais:paisDe(x.p),entregas:1,km:Number(x.v.km_rodado)||0,
   sub:(x.v.origem||"")+" → "+(x.v.destino||"")})).sort((a,b)=>b.km-a.km).slice(0,20);
 const mapa={};
 viagensFiltradas().forEach(({v,p})=>{ if(!p)return; let chave,base;
  const emp=p.empresa_id&&emps[p.empresa_id]?emps[p.empresa_id]:null;
  if(R.cat==="empresas"){ if(!emp)return; chave="e"+emp.id; base={...emp,pais:paisDe(emp),sub:(membros[emp.id]||0)+" membros"}; }
  else if(R.cat==="motoristas"){ chave="m"+p.id; base={nome:p.nome||"Motorista",logo_url:p.avatar_url,pais:paisDe(p),sub:(emp?emp.nome:"Sem empresa")+" · "+(p.divisao||"")}; }
  else if(R.cat==="paises"){ const pa=emp?paisDe(emp):paisDe(p); chave="p"+pa; base={nome:pa,pais:pa,sub:""}; }
  else{ const dv=p.divisao||"Sem divisão"; chave="d"+dv; base={nome:dv,pais:paisDe(p),sub:""}; }
  const item=mapa[chave]||(mapa[chave]={...base,entregas:0,km:0,pag:0});
  item.entregas++; item.km+=Number(v.km_rodado)||0; item.pag+=Number(v.pagamento)||0; });
 let lista=Object.values(mapa);
 if(R.pais!=="todos"&&R.cat!=="paises") lista=lista.filter(x=>x.pais===R.pais);
 return lista.sort((a,b)=>b.km-a.km); }
const CATS=[["empresas","🏢","Empresas"],["motoristas","◎","Motoristas"],["paises","🌐","Por País"],["divisoes","🗺️","Divisões"],["recordes","🏆","Recordes"]];
function desenhar(){ const alvo=document.getElementById("rk-raiz"); if(!alvo||!R.dados)return;
 const paises=[...new Set([...R.dados.empresas.map(paisDe),...R.dados.perfis.map(paisDe)])];
 const btn=(g,v,r)=>`<button class="rk2-btn ${R[g]===v?"on":""}" onclick="rk2Set('${g}','${v}')">${r}</button>`;
 const lista=agrupar(); const camp=lista[0]; const resto=lista.slice(1);
 alvo.innerHTML=`<div class="rk2-wrap">
 <aside class="rk2-side"><h3>RANKING</h3>
 ${CATS.map(c=>`<button class="rk2-cat ${R.cat===c[0]?"on":""}" onclick="rk2Set('cat','${c[0]}')"><span>${c[1]}</span>${c[2]}</button>`).join("")}</aside>
 <div class="rk2-main">
 <div class="rk2-barra-topo">
 ${R.cat!=="paises"?`<div class="rk2-grupo">${btn("pais","todos","🌐 Todos")}${paises.map(p=>btn("pais",p,flag(p)+" "+esc(p))).join("")}</div>`:"<span></span>"}
 <div class="rk2-grupo">${btn("periodo","mensal","Mensal")}${btn("periodo","anual","Anual")}</div>
 <div class="rk2-grupo">${btn("jogo","todos","Todos")}${btn("jogo","ETS","🚛 ETS2")}${btn("jogo","ATS","ATS")}</div></div>
 <div class="rk2-mes"><button class="rk2-btn" onclick="rk2Mes(-1)">◀</button>
 <span>${R.periodo==="mensal"?MESES[R.mes.getMonth()]+" de ":""}${R.mes.getFullYear()}</span>
 <button class="rk2-btn" onclick="rk2Mes(1)">▶</button></div>
 ${camp?`<div class="rk2-campeao"><div class="rk2-um"><b>1º</b><small>LÍDER</small></div>${logoDe(camp)}
   <div style="min-width:170px"><div class="rk2-cnome">${esc(camp.nome)}</div>
   <div class="rk2-sub">${flag(camp.pais)} ${esc(camp.pais)}${camp.sub?" · "+esc(camp.sub):""}</div></div>
   <div class="rk2-div"></div>
   <div><div class="rk2-rotulo">KM TOTAL</div><div class="rk2-ckm">📈 ${fmt(camp.km)} <small>km</small></div></div>
   <div class="rk2-div"></div>
   <div><div class="rk2-rotulo">ENTREGAS</div><div class="rk2-cent">📦 ${fmt(camp.entregas)}</div></div></div>
 ${resto.map((x,i)=>`<div class="rk2-linha"><div class="rk2-pos ${i===0?"p2":i===1?"p3":""}">${i+2}</div>${logoDe(x)}
   <div class="rk2-info"><div class="rk2-nome">${flag(x.pais)} ${esc(x.nome)}</div>
   <div class="rk2-sub">${x.entregas} entregas${x.sub?" · "+esc(x.sub):""}</div></div>
   <div class="rk2-prog"><i style="width:${camp.km?Math.max(3,x.km/camp.km*100):0}%"></i></div>
   <div class="rk2-km">${fmt(x.km)} <small>km</small></div></div>`).join("")}`
 :`<p style="color:#93a2b8">Nenhuma viagem nesse período/filtro.</p>`}
 </div></div>`; }
window.rk2Set=(g,v)=>{R[g]=v;desenhar();};
window.rk2Mes=n=>{R.mes=new Date(R.mes.getFullYear(),R.mes.getMonth()+(R.periodo==="anual"?n*12:n),1);desenhar();};
export async function carregarRanking(){ css();
 const sec=document.getElementById("ranking-vazio")?.closest("section")||document.getElementById("ranking-vazio")?.parentElement;
 if(!sec)return;
 if(!document.getElementById("rk-raiz")) sec.innerHTML='<div id="rk-raiz">Carregando...</div>';
 const [v,p,e]=await Promise.all([sb.from("viagens").select("*"),sb.from("perfis").select("*"),sb.from("empresas").select("*")]);
 R.dados={viagens:v.data||[],perfis:p.data||[],empresas:e.data||[]};
 desenhar(); }
export function desenharRanking(){ if(R.dados) desenhar(); else carregarRanking(); }
export async function atualizarRanking(){ await carregarRanking(); }
export function calcularDivisao(km) {
  if (km >= 50000) return "Diamante";
  if (km >= 20000) return "Ouro";
  if (km >= 8000) return "Prata";
  return "Bronze";
}

;(function(){var st=document.createElement("style");st.id="rk2-fix";
st.textContent=".rk2-cat.on{background:linear-gradient(90deg,#ffa00a,#ff8000)!important;box-shadow:0 4px 20px #ff8c004d!important}"
+".rk2-btn.on{background:linear-gradient(90deg,#ffa00a,#ff8000)!important;color:#fff!important}"
+".rk2-campeao{flex-wrap:nowrap!important;gap:18px!important;padding:22px!important}"
+".rk2-campeao .rk2-logo{width:96px!important;height:96px!important}"
+".rk2-cnome{font-size:24px!important}.rk2-ckm{font-size:26px!important}.rk2-cent{font-size:26px!important}"
+".rk2-um b{font-size:52px!important}"
+"@media(max-width:900px){.rk2-campeao{flex-wrap:wrap!important}}";
document.head.appendChild(st);})();
