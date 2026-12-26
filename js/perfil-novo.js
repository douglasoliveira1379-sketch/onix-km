import { sb } from './supabase.js';
const sec=document.querySelector('[data-painel="perfil"]');
if(sec){
const codPais=c=>{const m={BRASIL:'BR',PORTUGAL:'PT',ARGENTINA:'AR',CHILE:'CL',COLOMBIA:'CO',MEXICO:'MX',ESPANHA:'ES','ESTADOS UNIDOS':'US',PARAGUAI:'PY',URUGUAI:'UY'};c=(c||'BR').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');return m[c]||c.slice(0,2)};const bandeira=c=>[...codPais(c)].map(l=>String.fromCodePoint(127397+l.charCodeAt(0))).join('');
sec.innerHTML=`
<input type="hidden" id="perfil-nome"><input type="hidden" id="perfil-empresa"><style>
.pf-capa{position:relative;height:170px;border-radius:16px;overflow:hidden;background:url('img/fundo-login.jpg') center/cover}
.pf-eng{position:absolute;top:12px;right:12px;background:#000a;color:#f5c542;border:1px solid #f5c542;border-radius:50%;width:42px;height:42px;font-size:20px;cursor:pointer}
.pf-topo{display:flex;gap:16px;align-items:flex-end;margin:-45px 16px 0;position:relative}
.pf-foto{width:96px;height:96px;border-radius:50%;border:3px solid #f5c542;object-fit:cover;background:#222}
.pf-nome{font-size:24px;font-weight:800;color:#f5c542}
.pf-sub{color:#aaa;font-size:13px}
.pf-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:20px 0}
.pf-card{background:#141414;border:1px solid #f5c54255;border-radius:14px;padding:16px;text-align:center}
.pf-card b{font-size:24px;color:#f5c542;display:block}
.pf-card span{color:#aaa;font-size:12px;text-transform:uppercase}
.pf-trofeus{background:#141414;border:1px solid #f5c54255;border-radius:14px;padding:16px}
.pf-modal{display:none;position:fixed;inset:0;background:#000c;z-index:99;align-items:center;justify-content:center}
.pf-box{background:#161616;border:1px solid #f5c542;border-radius:16px;padding:22px;width:min(92vw,380px)}
.pf-box label{color:#ccc;font-size:13px;display:block;margin:12px 0 4px}
.pf-box input,.pf-box select{width:100%;padding:10px;border-radius:8px;border:1px solid #444;background:#0d0d0d;color:#fff}
.pf-btn{width:100%;margin-top:18px;padding:12px;border:0;border-radius:10px;background:#f5c542;color:#000;font-weight:800;cursor:pointer}
</style>
<div class="pf-capa"><button class="pf-eng" id="pf-eng" title="Editar perfil">⚙️</button></div>
<div class="pf-topo"><img class="pf-foto" id="pf-foto" alt="">
<div><div class="pf-nome"><span id="pf-nome">Motorista</span> <img id="pf-bandeira" style="width:30px;border-radius:4px;vertical-align:middle" alt=""></div>
<div class="pf-sub" id="pf-desde"></div><div class="pf-sub">Divisão: <span id="perfil-divisao">Bronze</span></div></div></div>
<div class="pf-cards">
<div class="pf-card"><b id="pf-ent-mes">0</b><span>Entregas no mês</span></div>
<div class="pf-card"><b id="pf-km-mes">0</b><span>Km no mês</span></div>
<div class="pf-card"><b id="pf-ent-total">0</b><span>Entregas totais</span></div>
<div class="pf-card"><b id="pf-km-total">0</b><span>Km totais</span></div>
<div class="pf-card"><b id="pf-rank">-</b><span>Ranking geral do mês</span></div>
</div>
<div class="pf-trofeus"><h3 style="color:#f5c542;margin:0 0 10px">🏆 Meus troféus e medalhas</h3>
<div id="pf-trofeus-lista" style="color:#aaa">Nenhum troféu ainda. Feche o mês no Top 10 do Ranking Geral e conquiste o seu!</div></div>
<div class="pf-modal" id="pf-modal"><div class="pf-box">
<h3 style="color:#f5c542;margin:0">⚙️ Editar perfil</h3>
<label>Foto de perfil</label><input type="file" id="pf-arquivo" accept="image/*">
<label>Nome exibido</label><input id="pf-nome-edit">
<label>Empresa</label><input id="pf-empresa-edit"><label>Email (não aparece no perfil)</label><input id="pf-email-edit" type="email">
<label>País</label><select id="pf-pais-edit">
<option value="BR">🇧🇷 Brasil</option><option value="PT">🇵🇹 Portugal</option>
<option value="AR">🇦🇷 Argentina</option><option value="CL">🇨🇱 Chile</option>
<option value="CO">🇨🇴 Colômbia</option><option value="MX">🇲🇽 México</option>
<option value="ES">🇪🇸 Espanha</option><option value="US">🇺🇸 Estados Unidos</option>
<option value="PY">🇵🇾 Paraguai</option><option value="UY">🇺🇾 Uruguai</option>
</select>
<button class="pf-btn" id="pf-salvar">Salvar</button>
<button class="pf-btn" id="pf-fechar" style="background:#333;color:#fff">Fechar</button>
</div></div>`;
let user=null,perfil=null,fotoNova=null;
const $=id=>document.getElementById(id);
async function carregar(){
const {data:{user:u}}=await sb.auth.getUser(); if(!u)return; user=u;
const {data:p}=await sb.from('perfis').select('*').eq('id',u.id).single(); perfil=p||{};
$('pf-nome').textContent=perfil.nome||'Motorista';
$('pf-bandeira').src='https://flagcdn.com/w80/'+codPais(perfil.pais).toLowerCase()+'.png';
if(perfil.foto_url)$('pf-foto').src=perfil.foto_url;
if(u.created_at)$('pf-desde').textContent='Membro desde '+new Date(u.created_at).toLocaleDateString('pt-BR',{month:'long',year:'numeric'});
$('pf-nome-edit').value=perfil.nome||'';$('pf-empresa-edit').value=perfil.empresa||'';$('pf-email-edit').value=u.email||'';$('pf-pais-edit').value=codPais(perfil.pais);
const {data:vs}=await sb.from('viagens').select('km_rodado,data_entrega,user_id');
const todas=vs||[],minhas=todas.filter(v=>v.user_id===u.id);
const agora=new Date(),mes=v=>{const d=new Date(v.data_entrega);return d.getMonth()===agora.getMonth()&&d.getFullYear()===agora.getFullYear()};
const soma=a=>Math.round(a.reduce((s,v)=>s+(+v.km_rodado||0),0)).toLocaleString('pt-BR');
$('pf-ent-mes').textContent=minhas.filter(mes).length;
$('pf-km-mes').textContent=soma(minhas.filter(mes));
$('pf-ent-total').textContent=minhas.length;
$('pf-km-total').textContent=soma(minhas);
const porUser={};todas.filter(mes).forEach(v=>porUser[v.user_id]=(porUser[v.user_id]||0)+(+v.km_rodado||0));
const ordem=Object.entries(porUser).sort((a,b)=>b[1]-a[1]);
const pos=ordem.findIndex(([id])=>id===u.id);
$('pf-rank').textContent=pos>=0?(pos+1)+'º':'-';
}
$('pf-eng').onclick=()=>$('pf-modal').style.display='flex';
$('pf-fechar').onclick=()=>$('pf-modal').style.display='none';
$('pf-arquivo').onchange=e=>{const f=e.target.files[0];if(!f)return;
const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=256;
const x=c.getContext('2d'),m=Math.min(img.width,img.height);
x.drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,256,256);
fotoNova=c.toDataURL('image/jpeg',.85);$('pf-foto').src=fotoNova;};
img.src=URL.createObjectURL(f);};
$('pf-salvar').onclick=async()=>{
const dados={nome:$('pf-nome-edit').value.trim(),pais:$('pf-pais-edit').value,empresa:$('pf-empresa-edit').value.trim()};
if(fotoNova)dados.foto_url=fotoNova;
const {error}=await sb.from('perfis').update(dados).eq('id',user.id);
if(error)return alert('Erro ao salvar: '+error.message);
const email=$('pf-email-edit').value.trim();
if(email&&email!==user.email){const {error:e2}=await sb.auth.updateUser({email});
if(e2)return alert('Perfil salvo, mas o email deu erro: '+e2.message);
alert('Perfil salvo! Confirme o novo email na caixa de entrada.');}
else alert('Perfil atualizado!');
$('pf-modal').style.display='none';carregar();};
carregar();
}
