// ============================================================
// OnixKM - painel do motorista
// ============================================================
import {
  sb,
  exigirLogin,
  carregarPerfil,
  salvarPerfil,
  escapar,
  numero,
  dinheiro,
  aviso,
  dataHora,
  hojeISO,
} from "./supabase.js?v=2";
import { sair } from "./auth.js";
import { atualizarRanking, desenharRanking } from "./ranking.js?v=6";
import {
  adicionarVeiculo,
  abrirFormularioVeiculo,
  fecharFormularioVeiculo,
  desenharFrota,
  resumoFrota,
} from "./frota.js";
import { desenharGrafico } from "./grafico.js";
import { ligarTelemetria, desenharAmostras } from "./telemetry.js";

const estado = {
  sessao: null,
  perfil: null,
  viagens: [],
  frota: [],
};

// ------------------------------------------------------------
// Início
// ------------------------------------------------------------
(async function iniciar() {
  estado.sessao = await exigirLogin();
  if (!estado.sessao) return;

  document.getElementById("email-motorista").textContent = estado.sessao.user.email;
  document.getElementById("saudacao").textContent =
    "Olá, " + (estado.sessao.user.user_metadata?.nome || "motorista") + "!";

  document.getElementById("btn-sair").onclick = sair;
  document.getElementById("form-perfil").onsubmit = atualizarPerfil;

  document.querySelectorAll("[data-aba]").forEach((b) => {
    b.onclick = () => trocarAba(b.dataset.aba);
  });
  try{var salva=localStorage.getItem('rk-aba');if(salva&&document.querySelector('[data-painel="'+salva+'"]'))trocarAba(salva);}catch(e){}

  const btnAdd = document.getElementById("btn-add-veiculo");
  if (btnAdd) btnAdd.onclick = abrirFormularioVeiculo;

  const btnCancelaVeiculo = document.getElementById("btn-cancelar-veiculo");
  if (btnCancelaVeiculo) btnCancelaVeiculo.onclick = fecharFormularioVeiculo;

  const formVeiculo = document.getElementById("form-add-veiculo");
  if (formVeiculo) formVeiculo.onsubmit = salvarVeiculo;

  const filtroRanking = document.getElementById("filtro-divisao");
  if (filtroRanking) filtroRanking.onchange = () => desenharRanking(estado.sessao.user.id);

  try {
    estado.perfil = await carregarPerfil(estado.sessao.user.id);
    preencherPerfil();
  } catch (erro) {
    aviso("Não foi possível carregar o perfil: " + erro.message, "erro");
  }

  await recarregar();
  await atualizarRanking(estado.sessao.user.id);
  ligarTempoReal();
  ligarTelemetria(estado.sessao.user.id);
})();

// ------------------------------------------------------------
// Abas
// ------------------------------------------------------------
function trocarAba(nome) {
  if(!document.querySelector('[data-painel="'+nome+'"]'))return;try{localStorage.setItem('rk-aba',nome);}catch(e){}
  document.querySelectorAll("[data-aba]").forEach((b) =>
    b.classList.toggle("ativa", b.dataset.aba === nome)
  );
  document.querySelectorAll("[data-painel]").forEach((p) => {
    p.hidden = p.dataset.painel !== nome;
  });
}

// ------------------------------------------------------------
// Dados
// ------------------------------------------------------------
async function recarregar() {
  const id = estado.sessao.user.id;

  const [viagens, frota, ativa, amostras] = await Promise.all([
    sb.from("viagens").select("*").eq("user_id", id).order("data_entrega", { ascending: false }).limit(200),
    sb.from("frota").select("*").eq("user_id", id).order("criado_em", { ascending: false }),
    sb.from("viagens_ativas").select("*").eq("user_id", id).maybeSingle(),
    sb.from("telemetria").select("*").eq("user_id", id).order("criado_em", { ascending: false }).limit(30),
  ]);

  if (viagens.error) return aviso("Erro nas viagens: " + viagens.error.message, "erro");
  if (frota.error) return aviso("Erro na frota: " + frota.error.message, "erro");

  estado.viagens = viagens.data || [];
  estado.frota = frota.data || [];

  atualizarResumo();
  atualizarExtras();
  desenharViagens();
  desenharFrota(estado.frota);
  desenharGrafico(estado.viagens);
  desenharViagemAtiva(ativa.data);
  desenharAmostras(amostras.data || []);
}

function atualizarResumo() {
  const v = estado.viagens;
  const km = v.reduce((s, t) => s + Number(t.km_rodado || 0), 0);
  const euro = v.filter((t) => t.moeda === "EUR").reduce((s, t) => s + Number(t.pagamento || 0), 0);
  const dolar = v.filter((t) => t.moeda === "USD").reduce((s, t) => s + Number(t.pagamento || 0), 0);

  const resumo = resumoFrota(estado.frota);

  document.getElementById("kpi-entregas").textContent = numero(v.length);
  document.getElementById("kpi-km").textContent = numero(km) + " km";
  const moedas = Math.round(km * 0.4 + v.length * 25 + v.filter((t) => Number(t.dano || 0) === 0).length * 25); document.getElementById("kpi-euro").textContent = moedas.toLocaleString("pt-BR"); const eco = document.getElementById("saldo-moedas-eco"); if (eco) eco.textContent = moedas.toLocaleString("pt-BR");
  document.getElementById("kpi-frota").textContent = numero(resumo.ativos) + " de " + numero(resumo.total);
  document.getElementById("kpi-dano").textContent =
    numero(Math.max(0, ...v.map((t) => Number(t.dano || 0))), 1) + " %";

  const frotaTexto = document.getElementById("frota-resumo");
  if (frotaTexto) {
    frotaTexto.textContent =
      resumo.total + " veículos · ETS2: " + resumo.ets2 + " · ATS: " + resumo.ats +
      " · em operação: " + resumo.ativos;
  }
}

function atualizarExtras() {
  const v = estado.viagens;
  const contagem = {};
  v.forEach((t) => {
    const c = (t.carga || "").trim();
    if (c) contagem[c] = (contagem[c] || 0) + 1;
  });
  const comum = Object.entries(contagem).sort((a, b) => b[1] - a[1])[0];
 const elCarga = document.getElementById("kpi-carga");
if (elCarga) elCarga.textContent = moeda(carga);

  const km = v.reduce((s, t) => s + Number(t.km_rodado || 0), 0);
  const divisao = km >= 50000 ? "Diamante" : km >= 20000 ? "Ouro" : km >= 8000 ? "Prata" : "Bronze";
 const elDivisao = document.getElementById("perfil-divisao");
if (elDivisao) elDivisao.textContent = estado.perfil?.divisao || divisao;
}

function moedasViagem(t){return Math.round(Number(t.km_rodado||0)*0.4+25+(Number(t.dano||0)===0?25:0));}function atualizarCardsViagens(todas){var agora=new Date(),m=agora.getMonth(),a=agora.getFullYear();function doMes(mm,aa){return todas.filter(function(t){var d=new Date(t.data_entrega);return d.getMonth()===mm&&d.getFullYear()===aa;});}var atual=doMes(m,a);var ad=new Date(a,m-1,1);var ant=doMes(ad.getMonth(),ad.getFullYear());function soma(l){return l.reduce(function(x,t){return x+moedasViagem(t);},0);}var moedas=soma(atual),moedasAnt=soma(ant);var media=atual.length?Math.round(moedas/atual.length):0;var mediaAnt=ant.length?Math.round(moedasAnt/ant.length):0;function variacao(v,va){if(!va)return "sem dados do m\u00eas anterior";var pc=Math.round((v-va)/va*100);return (pc>=0?"\u2191 +":"\u2193 ")+pc+"% vs m\u00eas anterior";}function set(id,txt){var e=document.getElementById(id);if(e)e.textContent=txt;}function barra(id,pc){var e=document.getElementById(id);if(e)e.style.width=Math.max(0,Math.min(100,pc))+"%";}set("cv-moedas",moedas.toLocaleString("pt-BR"));set("cv-moedas-sub",variacao(moedas,moedasAnt));barra("cv-moedas-barra",moedas/20);set("cv-media",media+" moedas");set("cv-media-sub",variacao(media,mediaAnt));barra("cv-media-barra",media/2.5);set("cv-viagens",atual.length);set("cv-viagens-sub",variacao(atual.length,ant.length));barra("cv-viagens-barra",atual.length*10);}function desenharViagens() { atualizarCardsViagens(estado.viagens);
  const corpo = document.getElementById("tabela-viagens");
  const vazio = document.getElementById("viagens-vazio");
  const filtro = document.getElementById("filtro-jogo")?.value || "todos";

  const lista = estado.viagens.filter((t) => filtro === "todos" || t.jogo === filtro);
  corpo.innerHTML = "";
  vazio.hidden = lista.length > 0;

  lista.forEach((t) => {
    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" + escapar(t.jogo) + "</td>" +
      "<td>" + escapar(t.origem) +
        (t.destino ? " → " + escapar(t.destino) : "") + "</td>" +
      "<td>" + escapar(t.carga || "—") + "</td>" +
      "<td>" + numero(t.km_rodado, 1) + " km</td>" +
      "<td>" + dinheiro(t.pagamento, t.moeda) + "</td>" +
      "<td>💰 " + Math.round(Number(t.km_rodado||0)*0.4+25+(Number(t.dano||0)===0?25:0)) + "</td>" + "<td>" + dataHora(t.data_entrega) + "</td>" +
      '<td><button class="link-perigo" data-apagar="' + t.id + '">Excluir</button></td>';
    corpo.appendChild(tr);
  });

  corpo.querySelectorAll("[data-apagar]").forEach((b) => {
    b.onclick = () => apagarViagem(b.dataset.apagar);
  });
}

function desenharViagemAtiva(ativa) {
  const bloco = document.getElementById("viagem-ativa");
  const texto = document.getElementById("viagem-ativa-texto");
  const barra = document.getElementById("viagem-ativa-barra"); if (!bloco) return;
  if (!ativa) {
    bloco.hidden = true;
    return;
  }
  const pct = ativa.km_planejado > 0
    ? Math.min(100, Math.round((ativa.km_rodado / ativa.km_planejado) * 100))
    : 0;
  texto.innerHTML =
    "<b>" + escapar(ativa.origem || "?") + " → " + escapar(ativa.destino || "?") + "</b><br>" +
    '<small>' + escapar(ativa.carga || "sem carga") + " · " + escapar(ativa.jogo) + "</small><br>" +
    numero(ativa.km_rodado, 1) + " / " + numero(ativa.km_planejado, 1) + " km (" + pct + "%)";
  barra.style.width = pct + "%";
  bloco.hidden = false;
}

// ------------------------------------------------------------
// Ações
// ------------------------------------------------------------
async function registrarViagem(e) {
  e.preventDefault();
  const botao = e.target.querySelector("button[type=submit]");
  botao.disabled = true;

  const jogo = document.getElementById("jogo").value;
  const registro = {
    user_id: estado.sessao.user.id,
    jogo,
    origem: document.getElementById("origem").value.trim(),
    destino: document.getElementById("destino").value.trim(),
    carga: document.getElementById("carga").value.trim(),
    km_rodado: Number(document.getElementById("km").value || 0),
    pagamento: Number(document.getElementById("pagamento").value || 0),
    moeda: jogo === "ATS" ? "USD" : "EUR",
  };

  if (!registro.origem) {
    aviso("Informe a cidade de origem.", "erro");
    botao.disabled = false;
    return;
  }

  const { data, error } = await sb.from("viagens").insert(registro).select().single();
  botao.disabled = false;

  if (error) return aviso("Erro ao salvar: " + error.message, "erro");

  estado.viagens.unshift(data);
  if(window.empAvisarDiscord)empAvisarDiscord(data);
  atualizarResumo();
  atualizarExtras();
  desenharViagens();
  desenharGrafico(estado.viagens);
  aviso("Viagem registrada.", "ok");
  enviarEmbedViagem(registro);
  await atualizarRanking(estado.sessao.user.id);
}

async function salvarVeiculo(e) {
  e.preventDefault();
  const botao = e.target.querySelector("button[type=submit]");
  botao.disabled = true;

  try {
    const novo = await adicionarVeiculo(estado.sessao.user.id, {
      jogo: document.getElementById("veiculo-jogo").value,
      marca_modelo: document.getElementById("veiculo-marca").value,
      identificacao: document.getElementById("veiculo-identificacao").value,
      odometro: document.getElementById("veiculo-odometro").value,
      status: document.getElementById("veiculo-status").value,
    });

    estado.frota.unshift(novo);
    atualizarResumo();
    desenharFrota(estado.frota);
    fecharFormularioVeiculo();
    aviso("Veículo adicionado à frota.", "ok");
  } catch (erro) {
    aviso("Erro ao adicionar veículo: " + erro.message, "erro");
  }

  botao.disabled = false;
}

async function apagarViagem(id) {
  if (!confirm("Excluir esta viagem?")) return;
  const { error } = await sb.from("viagens").delete().eq("id", id);
  if (error) return aviso("Erro ao excluir: " + error.message, "erro");
  estado.viagens = estado.viagens.filter((t) => t.id !== id);
  atualizarResumo();
  atualizarExtras();
  desenharViagens();
  desenharGrafico(estado.viagens);
  aviso("Viagem excluída.", "ok");
  await atualizarRanking(estado.sessao.user.id);
}

async function apagarVeiculo(id) {
  if (!confirm("Excluir este veículo?")) return;
  const { error } = await sb.from("frota").delete().eq("id", id);
  if (error) return aviso("Erro ao excluir: " + error.message, "erro");
  estado.frota = estado.frota.filter((f) => f.id !== id);
  atualizarResumo();
  desenharFrota(estado.frota);
  aviso("Veículo excluído.", "ok");
}

function preencherPerfil() {
  document.getElementById("perfil-nome").value = estado.perfil?.nome || "";
  document.getElementById("perfil-empresa").value = estado.perfil?.empresa || "";
  document.getElementById("perfil-divisao").textContent = estado.perfil?.divisao || "Bronze";
}

async function atualizarPerfil(e) {
  e.preventDefault();
  try {
    estado.perfil = await salvarPerfil(estado.sessao.user.id, {
      nome: document.getElementById("perfil-nome").value.trim(),
      empresa: document.getElementById("perfil-empresa").value.trim(),
    });
    document.getElementById("saudacao").textContent = "Olá, " + estado.perfil.nome + "!";
    aviso("Perfil atualizado.", "ok");
    await atualizarRanking(estado.sessao.user.id);
  } catch (erro) {
    aviso("Erro ao salvar perfil: " + erro.message, "erro");
  }
}

// ------------------------------------------------------------
// Tempo real
// ------------------------------------------------------------
function ligarTempoReal() {
  sb.channel("onix-viagem-ativa")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "viagens_ativas" },
      (payload) => {
        if (payload.new && payload.new.user_id === estado.sessao.user.id) {
          desenharViagemAtiva(payload.new);
        }
      }
    )
    .subscribe();
}// Configurações: Discord
async function enviarDiscord(texto) {
  const url = localStorage.getItem("discordWebhook");
  if (!url) return false;
  const resp = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content: texto }),
  });
  return resp.ok;
}

function ligarConfig() {
  const campo = document.getElementById("discord-webhook");
  const status = document.getElementById("config-status");
  if (!campo) return;
  campo.value = localStorage.getItem("discordWebhook") || "";

  document.getElementById("form-config").addEventListener("submit", (e) => {
    e.preventDefault();
    localStorage.setItem("discordWebhook", campo.value.trim());
    status.textContent = "Webhook salvo ✅";
  });

  document.getElementById("testar-discord").addEventListener("click", async () => {
    localStorage.setItem("discordWebhook", campo.value.trim());
    status.textContent = "Enviando teste...";
    const ok = await enviarDiscord("🚛 Teste do OnixKM: webhook funcionando!");
    status.textContent = ok ? "Mensagem enviada, confere o Discord ✅" : "Falhou, confere a URL do webhook ❌";
  });
}

ligarConfig();
async function enviarEmbedViagem(r) {
  const url = "https://discord.com/api/webhooks/1584324635405717675/Qg6nFsVKoJ9id0ty94kjWKzRc1mxNkLlQoud2gwn92pi0Zpy5QoVekeWTBAm8i2d25-Z";
  if (!url) return;
  const motorista = estado.perfil?.nome_exibicao || estado.perfil?.nome || "Motorista";
  const simbolo = r.moeda === "USD" ? "$" : "€";
  const porKm = r.km_rodado > 0 ? (r.pagamento / r.km_rodado).toFixed(2) : "0.00";
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      embeds: [{
        title: "✅ Entrega concluída",
        color: 3066993,
        fields: [
          { name: "👤 Motorista", value: motorista, inline: true },
          { name: "🎮 Jogo", value: r.jogo || "-", inline: true },
          { name: "📦 Carga", value: r.carga || "-", inline: true },
          { name: "📍 Origem", value: r.origem || "-", inline: true },
          { name: "🏁 Destino", value: r.destino || "-", inline: true },
          { name: "🛣️ Distância", value: r.km_rodado + " km", inline: true },
          { name: "💰 Pagamento", value: simbolo + " " + r.pagamento.toLocaleString("pt-BR"), inline: true },
          { name: "📊 Por km", value: simbolo + " " + porKm + "/km", inline: true },
        ],
        footer: { text: "OnixKM" },
        timestamp: new Date().toISOString(),
      }],
    }),
  });
}



