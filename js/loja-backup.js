const itens=[
["🚛🏆","Caminhão de Ouro","Badge exclusiva no perfil","4,90"],
["👑","Rei da Estrada","Título dourado no ranking","9,90"],
["💎","Lenda Ônix","Moldura animada + título","14,90"],
["🎖️","Selo de Apoiador","Mostre que apoia o Ônix KM","2,90"]];
const p=document.querySelector('[data-painel="loja"]');
if(p){p.innerHTML='<h2>🛒 Loja Ônix</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px">'+itens.map(i=>`<div style="background:#1a1a22;border:1px solid #333;border-radius:14px;padding:18px;text-align:center"><div style="font-size:42px">${i[0]}</div><h3>${i[1]}</h3><p>${i[2]}</p><strong style="color:#f5c542;font-size:22px">R$ ${i[3]}</strong><br><br><button class="btn-comprar" data-item="${i[1]}" data-preco="${i[3]}">💠 Comprar com Pix</button></div>`).join('')+'</div>';}
function campoPix(id,v){return id+String(v.length).padStart(2,'0')+v;}
function crcPix(s){let c=0xFFFF;for(let i=0;i<s.length;i++){c^=s.charCodeAt(i)<<8;for(let j=0;j<8;j++)c=(c&0x8000)?((c<<1)^0x1021):(c<<1);c&=0xFFFF;}return c.toString(16).toUpperCase().padStart(4,'0');}
function payloadPix(preco){preco=String(preco).replace('R$','').trim().replace(',','.');
  const conta=campoPix('00','br.gov.bcb.pix')+campoPix('01','+5511975758930');
  let p=campoPix('00','01')+campoPix('26',conta)+campoPix('52','0000')+campoPix('53','986')+campoPix('54',Number(preco).toFixed(2))+campoPix('58','BR')+campoPix('59','DOUGLAS OLIVER')+campoPix('60','SAO PAULO')+campoPix('62',campoPix('05','***'))+'6304';
  return p+crcPix(p);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('.btn-comprar'); if(!b) return;
  const codigo=payloadPix(b.dataset.preco);
  const fundo=document.createElement('div');
  fundo.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;z-index:9999';
  fundo.innerHTML='<div style="background:#fff;color:#000;padding:20px;border-radius:12px;text-align:center;max-width:320px"><h3>'+b.dataset.item+'</h3><p>R$ '+b.dataset.preco.replace('.',',')+'</p><img width="220" src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data='+encodeURIComponent(codigo)+'"><textarea readonly style="width:100%;height:60px">'+codigo+'</textarea><button id="copiarPix">Copiar código Pix</button> <button id="fecharPix">Fechar</button></div>';
  document.body.appendChild(fundo);
  fundo.querySelector('#fecharPix').onclick=()=>fundo.remove();
  fundo.querySelector('#copiarPix').onclick=ev=>{navigator.clipboard.writeText(codigo);ev.target.textContent='Copiado!';};
});
