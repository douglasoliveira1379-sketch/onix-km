// ============================================================
// OnixKM - ranking público entre os motoristas
// ============================================================
import { sb, escapar, numero, dinheiro, aviso } from "./supabase.js?v=2";

let lista = [];

export async function carregarRanking() {
  const { data, error } = await sb
    .from("ranking")
    .select("user_id, nome, empresa, divisao, entregas, km_total, ganhos_total")
    .order("km_total", { ascending: false })
    .limit(100);

  if (error) throw error;

  lista = (data || []).map((m) => ({
    ...m,
    divisao: m.divisao || calcularDivisao(Number(m.km_total || 0)),
  }));

  return lista;
}

export function calcularDivisao(km) {
  if (km >= 50000) return "Diamante";
  if (km >= 20000) return "Ouro";
  if (km >= 8000) return "Prata";
  return "Bronze";
}

export function desenharRanking(userId) {
  const corpo = document.getElementById("tabela-ranking");
  const vazio = document.getElementById("ranking-vazio");
  if (!corpo) return;

  const filtro = document.getElementById("filtro-divisao")?.value || "todas";
  const linhas = lista.filter((m) => filtro === "todas" || m.divisao === filtro);

  corpo.innerHTML = "";
  if (vazio) vazio.hidden = linhas.length > 0;

  linhas.forEach((m, indice) => {
    const tr = document.createElement("tr");
    const eu = m.user_id === userId;
    if (eu) tr.className = "linha-eu";

    tr.innerHTML =
      "<td>" + (indice + 1) + "º</td>" +
      "<td>" + escapar(m.nome || "Motorista") + (eu ? " <small>(você)</small>" : "") + "</td>" +
      "<td>" + escapar(m.empresa || "—") + "</td>" +
      "<td>" + escapar(m.divisao) + "</td>" +
      "<td>" + numero(m.entregas) + "</td>" +
      "<td>" + numero(m.km_total) + " km</td>" +
      "<td>" + dinheiro(m.ganhos_total, "EUR") + "</td>";

    corpo.appendChild(tr);
  });

  pintarResumo(userId);
}

function pintarResumo(userId) {
  const minhaPosicao = lista.findIndex((m) => m.user_id === userId);
  const eu = lista[minhaPosicao];

  const pos = document.getElementById("rk-posicao");
  const div = document.getElementById("rk-divisao");
  const dist = document.getElementById("rk-distancia");
  const total = document.getElementById("rk-total");

  if (pos) pos.textContent = minhaPosicao >= 0 ? minhaPosicao + 1 + "º" : "—";
  if (div) div.textContent = eu?.divisao || calcularDivisao(Number(eu?.km_total || 0));
  if (dist) dist.textContent = numero(eu?.km_total || 0) + " km";
  if (total) total.textContent = numero(lista.length);
}

export async function atualizarRanking(userId) {
  try {
    await carregarRanking();
    desenharRanking(userId);
  } catch (erro) {
    aviso("Não foi possível carregar o ranking: " + erro.message, "erro");
  }
}
