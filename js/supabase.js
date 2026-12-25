// ============================================================
// OnixKM - conexão única com o Supabase
// A chave abaixo é a chave publicável (pode ficar no navegador).
// NUNCA coloque a chave service_role neste arquivo.
// ============================================================

export const SUPABASE_URL = "https://pejpszvytdngytammsxj.supabase.co";
export const SUPABASE_KEY = "sb_publishable_rcx13oaijoSEAuWKrnJrXg_mRia_gHQ";

export const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

window.sb=sb;
// ------------------------------------------------------------
// Sessão
// ------------------------------------------------------------
export async function sessaoAtual() {
  const { data } = await sb.auth.getSession();
  return data.session;
}

export async function exigirLogin() {
  const sessao = await sessaoAtual();
  if (!sessao) {
    location.href = "login.html";
    return null;
  }
  return sessao;
}

// ------------------------------------------------------------
// Perfil do motorista
// ------------------------------------------------------------
export async function carregarPerfil(userId) {
  const { data, error } = await sb
    .from("perfis")
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  if (error) throw error;

  if (!data) {
    const { data: criado, error: erroCriar } = await sb
      .from("perfis")
      .insert({ id: userId, nome: "Motorista" })
      .select()
      .single();
    if (erroCriar) throw erroCriar;
    return criado;
  }
  return data;
}

export async function salvarPerfil(userId, campos) {
  const { data, error } = await sb
    .from("perfis")
    .update(campos)
    .eq("id", userId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ------------------------------------------------------------
// Utilidades de tela
// ------------------------------------------------------------
export function escapar(texto) {
  return String(texto ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function numero(valor, casas = 0) {
  const n = Number(valor ?? 0);
  if (!Number.isFinite(n)) return "0";
  return n.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  });
}

export function dinheiro(valor, moeda) {
  const simbolo = moeda === "USD" ? "$" : "€";
  return simbolo + " " + numero(valor, 2);
}

export function aviso(mensagem, tipo = "info") {
  let caixa = document.getElementById("toast");
  if (!caixa) {
    caixa = document.createElement("div");
    caixa.id = "toast";
    caixa.className = "toast";
    document.body.appendChild(caixa);
  }
  caixa.textContent = mensagem;
  caixa.dataset.tipo = tipo;
  caixa.classList.add("visivel");
  clearTimeout(aviso._t);
  aviso._t = setTimeout(() => caixa.classList.remove("visivel"), 4200);
}

// ------------------------------------------------------------
// Datas
// ------------------------------------------------------------
export function dataHora(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function hojeISO() {
  const d = new Date();
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}
