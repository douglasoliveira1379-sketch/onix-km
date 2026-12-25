// ============================================================
// OnixKM - telemetria ao vivo (ponte entre o jogo e o Supabase)
// ============================================================
import { sb, numero, escapar } from "./supabase.js?v=2";

let canal = null;

export function ligarTelemetria(userId) {
  if (canal) return canal;

  canal = sb
    .channel("onix-telemetria-" + userId)
    .on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "telemetria", filter: "user_id=eq." + userId },
      (payload) => pintar(payload.new)
    )
    .subscribe();

  return canal;
}

export function desligarTelemetria() {
  if (canal) {
    sb.removeChannel(canal);
    canal = null;
  }
}

function pintar(t) {
  if (!t) return;

  const campos = {
    "tel-velocidade": numero(t.velocidade) + " km/h",
    "tel-rpm": numero(t.rpm) + " rpm",
    "tel-marcha": t.marcha ?? "—",
    "tel-combustivel": numero(t.combustivel, 1) + " %",
    "tel-dano": numero(t.dano, 1) + " %",
    "tel-posicao":
      t.pos_x != null && t.pos_z != null
        ? numero(t.pos_x) + ", " + numero(t.pos_z)
        : "sem posição",
  };

  Object.entries(campos).forEach(([id, valor]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = valor;
  });

  const hora = document.getElementById("tel-hora");
  if (hora) {
    hora.textContent = t.criado_em
      ? new Date(t.criado_em).toLocaleTimeString("pt-BR")
      : "agora";
  }
}

/** Desenha a tabela das amostras recebidas do aplicativo. */
export function desenharAmostras(lista) {
  const corpo = document.getElementById("tabela-telemetria");
  if (!corpo) return;

  corpo.innerHTML = "";
  (lista || []).forEach((t) => {
    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" + escapar(new Date(t.criado_em).toLocaleTimeString("pt-BR")) + "</td>" +
      "<td>" + numero(t.velocidade) + " km/h</td>" +
      "<td>" + numero(t.rpm) + "</td>" +
      "<td>" + escapar(t.marcha) + "</td>" +
      "<td>" + numero(t.combustivel, 1) + " %</td>" +
      "<td>" + numero(t.dano, 1) + " %</td>";
    corpo.appendChild(tr);
  });

  if ((lista || []).length > 0) pintar(lista[0]);
}
