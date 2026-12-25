import { sb, numero } from "./supabase.js?v=2";

async function atualizarEstatisticas() {
  const el = document.getElementById("estatisticas-rodape");
  if (!el) return;
  const { data, error } = await sb.from("ranking").select("empresa, entregas, km_total");
  if (error || !data) return;
  const empresas = new Set(data.map(m => (m.empresa || "").trim().toLowerCase()).filter(Boolean));
  const viagens = data.reduce((s, m) => s + (Number(m.entregas) || 0), 0);
  const km = data.reduce((s, m) => s + (Number(m.km_total) || 0), 0);
  const item = (valor, rotulo) => `<div style="min-width:110px"><strong style="display:block;font-size:1.3rem">${valor}</strong><span>${rotulo}</span></div>`;
  el.innerHTML = item(numero(empresas.size), "Empresas") + item(numero(data.length), "Motoristas") + item(numero(viagens), "Viagens") + item(numero(Math.round(km)) + " km", "Rodados no total");
}

atualizarEstatisticas();
setInterval(atualizarEstatisticas, 60000);
