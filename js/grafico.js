// ============================================================
// OnixKM - estatÃ­sticas e grÃ¡ficos do painel
// ============================================================
import { numero } from "./supabase.js?v=2";

/**
 * Agrupa as viagens por mÃªs e devolve os Ãºltimos N meses,
 * jÃ¡ no formato que o grÃ¡fico usa.
 */
export function porMes(viagens, meses = 6) {
  const agora = new Date();
  const chaves = [];

  for (let i = meses - 1; i >= 0; i--) {
    const d = new Date(agora.getFullYear(), agora.getMonth() - i, 1);
    chaves.push({
      ano: d.getFullYear(),
      mes: d.getMonth(),
      rotulo: d.toLocaleDateString("pt-BR", { month: "short" }).replace(".", ""),
    });
  }

  const resultado = chaves.map((c) => ({
    ...c,
    km: 0,
    euro: 0,
    dolar: 0,
    entregas: 0,
  }));

  viagens.forEach((t) => {
    const d = new Date(t.data_entrega || t.criado_em);
    if (Number.isNaN(d.getTime())) return;

    const alvo = resultado.find((r) => r.ano === d.getFullYear() && r.mes === d.getMonth());
    if (!alvo) return;

    alvo.km += Number(t.km_rodado || 0);
    alvo.entregas += 1;
    alvo.euro += Math.round(Number(t.km_rodado || 0) * 0.4 + 25 + (Number(t.dano || 0) === 0 ? 25 : 0));

  });

  return resultado;
}

/** Desenha as barras de distÃ¢ncia por mÃªs, em SVG, sem biblioteca externa. */
export function desenharGrafico(viagens) {
  const caixa = document.getElementById("grafico-meses");
  if (!caixa) return;

  const dados = porMes(viagens, 6);
  const maior = Math.max(1, ...dados.map((d) => d.km));

  const largura = 640;
  const altura = 200;
  const base = altura - 34;
  const topo = 18;
  const passo = (largura - 40) / dados.length;
  const larguraBarra = Math.min(56, passo - 16);

  let barras = "";

  dados.forEach((d, i) => {
    const x = 20 + i * passo + (passo - larguraBarra) / 2;
    const h = ((base - topo) * d.km) / maior;
    const y = base - h;

    barras +=
      '<rect x="' + x + '" y="' + y + '" width="' + larguraBarra + '" height="' + Math.max(0, h) +
      '" rx="4" fill="#f1a34a"></rect>';

    if (d.km > 0) {
      barras +=
        '<text x="' + (x + larguraBarra / 2) + '" y="' + (y - 6) +
        '" fill="#8e9aa8" font-size="11" text-anchor="middle" font-family="sans-serif">' +
        numero(d.km) + '</text>';
    }

    barras +=
      '<text x="' + (x + larguraBarra / 2) + '" y="' + (base + 18) +
      '" fill="#8e9aa8" font-size="11" text-anchor="middle" font-family="sans-serif">' +
      d.rotulo + '</text>';
  });

  caixa.innerHTML =
    '<svg viewBox="0 0 ' + largura + " " + altura + '" width="100%" height="' + altura +
    '" role="img" aria-label="DistÃ¢ncia percorrida por mÃªs">' +
    '<line x1="16" y1="' + base + '" x2="' + (largura - 16) + '" y2="' + base +
    '" stroke="#2b3542" stroke-width="1"></line>' +
    barras +
    "</svg>";

  pintarTotais(dados);
}

function pintarTotais(dados) {
  const km = dados.reduce((s, d) => s + d.km, 0);
  const entregas = dados.reduce((s, d) => s + d.entregas, 0);
  const ganhos = dados.reduce((s, d) => s + d.euro + d.dolar, 0);

  const elKm = document.getElementById("gr-km");
  const elEntregas = document.getElementById("gr-entregas");
  const elGanhos = document.getElementById("gr-ganhos");

  if (elKm) elKm.textContent = numero(km) + " km";
  if (elEntregas) elEntregas.textContent = numero(entregas);
  if (elGanhos) elGanhos.textContent = numero(ganhos, 2);
}
