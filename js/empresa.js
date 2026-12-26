
function empEsc(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
function empNome(p){return p?(p.nome||p.nome_motorista||p.apelido||p.email||"Motorista"):"Motorista";}
function empBrasao(x){return x.logo_url?'<img class="emp-brasao" src="'+empEsc(x.logo_url)+'" style="object-fit:cover">':'<div class="emp-brasao" style="background:'+x.cor+'">'+empEsc(x.nome.charAt(0).toUpperCase())+'</div>';}
var empUid=null;
var empDados={empresas:[],perfis:[],pedidos:[],viagens:[],minha:null};
async function carregarEmpresa(){
  if(typeof sb==="undefined")return;
  var sess=await sb.auth.getSession();
  if(!sess.data.session)return;
  empUid=sess.data.session.user.id;
  var uid=empUid;
  var e=await sb.from("empresas").select("*").order("criado_em");
  var p=await sb.from("perfis").select("*");
  var d=await sb.from("empresa_pedidos").select("*").eq("status","pendente");
  var v=await sb.from("viagens").select("user_id,km_rodado,pagamento");
  empDados.empresas=e.data||[]; empDados.perfis=p.data||[]; empDados.pedidos=d.data||[]; empDados.viagens=v.data||[];
  var meu=empDados.perfis.find(function(x){return x.id===uid;});
  empDados.minha=empDados.empresas.find(function(x){return x.dono_id===uid||(meu&&meu.empresa_id===x.id);})||null;
  desenharEmpresa(uid);
}
function desenharEmpresa(uid){
  var minha=empDados.minha;
  document.getElementById("empresa-criar").hidden=!!minha;
  var box=document.getElementById("empresa-minha"); box.hidden=!minha;
  document.getElementById("empresa-titulo").textContent=minha?minha.nome:"Criar empresa";
  document.querySelectorAll("button,a,li").forEach(function(el){
    if(el.textContent.trim()==="Criar empresa"||el.id==="emp-menu"){el.id="emp-menu";el.textContent=minha?minha.nome:"Criar empresa";}
  });
  if(minha){
    var membros=empDados.perfis.filter(function(x){return x.empresa_id===minha.id;});
    var dono=minha.dono_id===uid;
    var h='<div class="emp-item">'+empBrasao(minha)+'<div><div class="emp-nome">'+empEsc(minha.nome)+'</div><div class="emp-desc">'+empEsc(minha.descricao)+'</div><div class="emp-desc">'+membros.length+' motorista(s)</div></div>';
    if(minha.discord_convite)h+='<div class="emp-espaco"></div><a class="emp-btn" style="background:#5865F2;color:#fff;text-decoration:none" href="'+empEsc(minha.discord_convite)+'" target="_blank">Entrar no Discord</a>';
    h+='</div>';
    h+='<h3>Motoristas</h3>'+membros.map(function(m){return '<div class="emp-item"><div class="emp-nome">'+empEsc(empNome(m))+(m.id===minha.dono_id?" (dono)":"")+'</div></div>';}).join("");
    if(dono){
      var pedidos=empDados.pedidos.filter(function(x){return x.empresa_id===minha.id;});
      h+='<h3>Pedidos de entrada ('+pedidos.length+')</h3>';
      h+=pedidos.length?pedidos.map(function(pd){var m=empDados.perfis.find(function(x){return x.id===pd.motorista_id;});return '<div class="emp-item"><div class="emp-nome">'+empEsc(empNome(m))+'</div><div class="emp-espaco"></div><button class="emp-btn" onclick="empAprovar(\''+pd.id+'\',\''+pd.motorista_id+'\')">Aprovar</button><button class="emp-btn sec" onclick="empRecusar(\''+pd.id+'\')">Recusar</button></div>';}).join(""):'<p class="emp-desc">Nenhum pedido no momento.</p>';
      h+='<h3>Configura\u00e7\u00f5es da empresa</h3>';
      h+='<label>Logo da empresa</label><br>'+empBrasao(minha)+'<br><input id="emp-logo" type="file" accept="image/*" onchange="empEnviarLogo(this)"><p id="emp-logo-msg" class="emp-desc"></p>';
      h+='<label>Nome da empresa</label><input id="emp-edit-nome" type="text" value="'+empEsc(minha.nome)+'">';
      h+='<label>Descri\u00e7\u00e3o</label><input id="emp-edit-desc" type="text" value="'+empEsc(minha.descricao)+'"><label>Pa&iacute;s da empresa</label><select id="emp-edit-pais" class="campo"><option value="Brasil">Brasil</option><option value="Portugal">Portugal</option><option value="Espanha">Espanha</option><option value="Alemanha">Alemanha</option><option value="Fran&ccedil;a">Fran&ccedil;a</option><option value="It&aacute;lia">It&aacute;lia</option><option value="Jap&atilde;o">Jap&atilde;o</option><option value="Argentina">Argentina</option><option value="Chile">Chile</option><option value="M&eacute;xico">M&eacute;xico</option><option value="EUA">EUA</option><option value="Reino Unido">Reino Unido</option><option value="Holanda">Holanda</option><option value="Pol&ocirc;nia">Pol&ocirc;nia</option><option value="Turquia">Turquia</option></select>';
      h+='<label>Cor do bras\u00e3o</label><input id="emp-edit-cor" type="color" value="'+minha.cor+'">';
      h+='<label>Link de convite do Discord</label><input id="emp-edit-convite" type="text" placeholder="https://discord.gg/..." value="'+empEsc(minha.discord_convite)+'">';
      h+='<label>Webhook do Discord (recebe as viagens dos motoristas)</label><input id="emp-edit-webhook" type="text" placeholder="https://discord.com/api/webhooks/..." value="'+empEsc(minha.discord_webhook)+'">';
      h+='<p class="emp-desc">No Discord: canal > engrenagem > Integra\u00e7\u00f5es > Webhooks > Novo webhook > Copiar URL.</p>';
      h+='<button class="emp-btn" onclick="empSalvar()">Salvar altera\u00e7\u00f5es</button> <span id="emp-salvar-msg"></span>';
      var outros=membros.filter(function(m){return m.id!==uid;});
      h+='<div class="emp-perigo"><h3>\u26a0\ufe0f Zona de perigo</h3>';
      h+='<label>Transferir a gest\u00e3o para</label><select id="emp-transferir"><option value="">Selecione um motorista</option>'+outros.map(function(m){return '<option value="'+m.id+'">'+empEsc(empNome(m))+'</option>';}).join("")+'</select> <button class="emp-btn sec" onclick="empTransferir()">Transferir gest\u00e3o</button>';
      h+='<p class="emp-desc">Excluir a empresa libera todos os motoristas e apaga os pedidos. N\u00e3o tem volta.</p>';
      h+='<button class="emp-btn perigo" onclick="empExcluir()">Excluir empresa</button></div>';
    }
    box.innerHTML=h;
  }
  var lista=document.getElementById("empresa-lista");
  lista.innerHTML=empDados.empresas.length?empDados.empresas.map(function(x){
    var qtd=empDados.perfis.filter(function(m){return m.empresa_id===x.id;}).length;
    var jaPedi=empDados.pedidos.some(function(pd){return pd.empresa_id===x.id&&pd.motorista_id===uid;});
    var botao="";
    if(!minha)botao=jaPedi?'<button class="emp-btn sec" disabled>Pedido enviado</button>':'<button class="emp-btn" onclick="empPedir(\''+x.id+'\')">Pedir entrada</button>';
    if(x.discord_convite)botao+=' <a class="emp-btn" style="background:#5865F2;color:#fff;text-decoration:none" href="'+empEsc(x.discord_convite)+'" target="_blank">Discord</a>';
    return '<div class="emp-item">'+empBrasao(x)+'<div><div class="emp-nome">'+empEsc(x.nome)+'</div><div class="emp-desc">'+empEsc(x.descricao)+'</div><div class="emp-desc">'+qtd+' motorista(s)</div></div><div class="emp-espaco"></div>'+botao+'</div>';
  }).join(""):'<p class="emp-desc">Nenhuma empresa criada ainda. Seja o primeiro!</p>';


}
async function empCriar(){
  var nome=document.getElementById("emp-nome").value.trim();
  var msg=document.getElementById("emp-msg");
  if(!nome){msg.textContent="Digite o nome da empresa.";return;}
  var r=await sb.from("empresas").insert({nome:nome,pais:(document.getElementById("emp-pais")||{}).value||"Brasil",descricao:document.getElementById("emp-desc").value.trim(),cor:document.getElementById("emp-cor").value,dono_id:empUid}).select().single();
  if(r.error){msg.textContent="Erro: "+r.error.message;return;}
  await sb.from("perfis").update({empresa_id:r.data.id,empresa:nome}).eq("id",empUid);
  carregarEmpresa();
}
async function empPedir(id){await sb.from("empresa_pedidos").insert({empresa_id:id,motorista_id:empUid});carregarEmpresa();}
async function empAprovar(pid,mid){await sb.from("empresa_pedidos").update({status:"aprovado"}).eq("id",pid);await sb.from("perfis").update({empresa_id:empDados.minha.id,empresa:empDados.minha.nome}).eq("id",mid);carregarEmpresa();}
async function empRecusar(pid){await sb.from("empresa_pedidos").delete().eq("id",pid);carregarEmpresa();}
async function empSalvar(){
  var nome=document.getElementById("emp-edit-nome").value.trim();
  var r=await sb.from("empresas").update({nome:nome,pais:(document.getElementById("emp-edit-pais")||{}).value||"Brasil",descricao:document.getElementById("emp-edit-desc").value.trim(),cor:document.getElementById("emp-edit-cor").value,discord_convite:document.getElementById("emp-edit-convite").value.trim(),discord_webhook:document.getElementById("emp-edit-webhook").value.trim()}).eq("id",empDados.minha.id);
  if(r.error){document.getElementById("emp-salvar-msg").textContent="Erro: "+r.error.message;return;}
  await sb.from("perfis").update({empresa:nome}).eq("empresa_id",empDados.minha.id);
  carregarEmpresa();
}
async function empEnviarLogo(input){
  var arq=input.files[0]; if(!arq)return;
  var msg=document.getElementById("emp-logo-msg"); msg.textContent="Enviando...";
  var ext=arq.name.split(".").pop();
  var caminho=empDados.minha.id+"."+ext;
  var up=await sb.storage.from("logos").upload(caminho,arq,{upsert:true});
  if(up.error){msg.textContent="Erro: "+up.error.message;return;}
  var url=sb.storage.from("logos").getPublicUrl(caminho).data.publicUrl+"?t="+Date.now();
  await sb.from("empresas").update({logo_url:url}).eq("id",empDados.minha.id);
  carregarEmpresa();
}
async function empTransferir(){
  var novo=document.getElementById("emp-transferir").value;
  if(!novo){alert("Selecione um motorista primeiro.");return;}
  if(!confirm("Passar a gest\u00e3o da empresa para esse motorista? Voc\u00ea continua na empresa, mas perde o controle."))return;
  await sb.from("empresas").update({dono_id:novo}).eq("id",empDados.minha.id);
  carregarEmpresa();
}
async function empExcluir(){
  var digitado=prompt("Isso apaga a empresa para sempre. Digite o nome dela para confirmar: "+empDados.minha.nome);
  if(digitado!==empDados.minha.nome){if(digitado!==null)alert("Nome n\u00e3o confere, nada foi apagado.");return;}
  await sb.from("perfis").update({empresa_id:null,empresa:""}).eq("empresa_id",empDados.minha.id);
  await sb.from("empresa_pedidos").delete().eq("empresa_id",empDados.minha.id);
  await sb.from("empresas").delete().eq("id",empDados.minha.id);
  carregarEmpresa();
}
document.getElementById("emp-criar-btn").addEventListener("click",empCriar);
var empTimer=setInterval(function(){if(typeof sb!=="undefined"&&sb.auth){clearInterval(empTimer);carregarEmpresa();}},600);
document.addEventListener("click",function(ev){if(ev.target.id==="emp-menu")carregarEmpresa();});

window.empAvisarDiscord=async function(v){
  try{
    var perfil=empDados.perfis.find(function(x){return x.id===empUid;});
    if(!perfil||!perfil.empresa_id)return;
    var emp=empDados.empresas.find(function(x){return x.id===perfil.empresa_id;});
    if(!emp||!emp.discord_webhook)return;
    var pular=["id","user_id","motorista_id","criado_em","created_at","empresa_id"];
    var campos=Object.keys(v).filter(function(k){return pular.indexOf(k)<0&&v[k]!==null&&v[k]!=="";}).slice(0,12).map(function(k){
      return {name:k.replace(/_/g," "),value:String(v[k]).slice(0,200),inline:true};
    });
    await fetch(emp.discord_webhook,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
      username:emp.nome,
      avatar_url:emp.logo_url||undefined,
      embeds:[{title:"\ud83d\ude9b Nova viagem registrada",description:"Motorista: **"+empNome(perfil)+"**",color:parseInt((emp.cor||"#5865F2").replace("#",""),16),fields:campos,footer:{text:emp.nome},timestamp:new Date().toISOString()}]
    })});
  }catch(e){}
};

setInterval(function(){var x=document.getElementById("emp-edit-pais");if(x&&!x.dataset.ok&&typeof empDados!=="undefined"&&empDados.minha){x.value=empDados.minha.pais||"Brasil";x.dataset.ok=1;}},500);

