// ============================================================
// OnixKM - formulário e listagem da frota
// ============================================================
import { sb, escapar, numero, aviso } from "./supabase.js?v=2";

export function abrirFormularioVeiculo() {
  const painel = document.getElementById("form-veiculo");
  if (!painel) return;
  painel.hidden = false;
  document.getElementById("veiculo-marca").focus();
}

export function fecharFormularioVeiculo() {
  const painel = document.getElementById("form-veiculo");
  if (!painel) return;
  painel.hidden = true;
  document.getElementById("form-add-veiculo").reset();
}

export async function adicionarVeiculo(userId, dados) {
  const registro = {
    user_id: userId,
    jogo: dados.jogo,
    marca_modelo: dados.marca_modelo.trim(),
    identificacao: dados.identificacao.trim(),
    odometro: Number(dados.odometro || 0),
    status: dados.status,
  };

  if (!registro.marca_modelo) throw new Error("Informe a marca e o modelo do veículo.");

  const { data, error } = await sb.from("frota").insert(registro).select().single();
  if (error) throw error;
  return data;
}

export function desenharFrota(lista) {
  const corpo = document.getElementById("tabela-frota");
  if (!corpo) return;

  corpo.innerHTML = "";
  lista.forEach((f) => {
    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" + escapar(f.jogo) + "</td>" +
      "<td>" + escapar(f.marca_modelo) + "</td>" +
      "<td>" + escapar(f.identificacao || "—") + "</td>" +
      "<td>" + numero(f.odometro) + " km</td>" +
      "<td>" + escapar(f.status) + "</td>" +
      '<td><button class="link-perigo" data-apagar-veiculo="' + f.id + '">Excluir</button></td>';
    corpo.appendChild(tr);
  });
}

export function resumoFrota(lista) {
  return {
    total: lista.length,
    ets2: lista.filter((f) => f.jogo === "ETS2").length,
    ats: lista.filter((f) => f.jogo === "ATS").length,
    ativos: lista.filter((f) => f.status === "Em operação").length,
  };
}

export function avisarFrota(erro) {
  aviso("Erro na frota: " + (erro?.message || erro), "erro");
}
