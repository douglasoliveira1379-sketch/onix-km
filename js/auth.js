// ============================================================
// OnixKM - autenticação (cadastro público para qualquer motorista)
// ============================================================
import { sb, aviso } from "./supabase.js?v=2";

const precisaSupabase = () => typeof window.supabase === "undefined";

// ------------------------------------------------------------
// Criar conta
// ------------------------------------------------------------
export async function criarConta(nome, email, senha, empresa) {
  if (precisaSupabase()) throw new Error("Biblioteca do Supabase não carregou.");
  if (!nome.trim()) throw new Error("Informe o nome do motorista.");
  if (senha.length < 8) throw new Error("A senha precisa ter ao menos 8 caracteres.");

  const { data, error } = await sb.auth.signUp({
    email: email.trim(),
    password: senha,
    options: {
      data: { nome: nome.trim(), empresa: (empresa || "").trim() },
      emailRedirectTo: location.origin + "/login.html",
    },
  });

  if (error) throw traduzir(error);

  // Sessão vazia = e-mail de confirmação foi enviado
  if (!data.session) {
    return { confirmarEmail: true };
  }
  return { confirmarEmail: false };
}

// ------------------------------------------------------------
// Entrar
// ------------------------------------------------------------
export async function entrar(email, senha) {
  if (precisaSupabase()) throw new Error("Biblioteca do Supabase não carregou.");
  const { data, error } = await sb.auth.signInWithPassword({
    email: email.trim(),
    password: senha,
  });
  if (error) throw traduzir(error);
  return data.session;
}

// ------------------------------------------------------------
// Sair
// ------------------------------------------------------------
export async function sair() {
  await sb.auth.signOut();
  location.href = "login.html";
}

// ------------------------------------------------------------
// Recuperar senha
// ------------------------------------------------------------
export async function recuperarSenha(email) {
  if (!email.trim()) throw new Error("Digite o seu e-mail primeiro.");
  const { error } = await sb.auth.resetPasswordForEmail(email.trim(), {
    redirectTo: location.origin + "/login.html?recuperar=1",
  });
  if (error) throw traduzir(error);
}

// ------------------------------------------------------------
// Definir nova senha (depois do link do e-mail)
// ------------------------------------------------------------
export async function definirNovaSenha(novaSenha) {
  if (novaSenha.length < 8) throw new Error("A senha precisa ter ao menos 8 caracteres.");
  const { error } = await sb.auth.updateUser({ password: novaSenha });
  if (error) throw traduzir(error);
}

// ------------------------------------------------------------
// Tradução das mensagens de erro
// ------------------------------------------------------------
function traduzir(error) {
  const texto = String(error?.message || "").toLowerCase();

  if (texto.includes("invalid login credentials"))
    return new Error("E-mail ou senha incorretos.");
  if (texto.includes("email not confirmed"))
    return new Error("Confirme o seu e-mail antes de entrar.");
  if (texto.includes("already registered") || texto.includes("already been registered"))
    return new Error("Este e-mail já possui uma conta. Use a opção Entrar.");
  if (texto.includes("password should be at least"))
    return new Error("A senha precisa ter ao menos 8 caracteres.");
  if (texto.includes("rate limit") || texto.includes("too many"))
    return new Error("Muitas tentativas. Aguarde alguns minutos e tente de novo.");
  if (texto.includes("failed to fetch") || texto.includes("networkerror"))
    return new Error("Sem conexão com o servidor. Verifique a internet.");

  return new Error(error?.message || "Não foi possível concluir a operação.");
}

// ------------------------------------------------------------
// Liga os formulários da página de login
// ------------------------------------------------------------
export function ligarTelaLogin() {
  const form = document.getElementById("form-login");
  const formCadastro = document.getElementById("form-cadastro");
  const formNovaSenha = document.getElementById("form-nova-senha");

  const abas = document.querySelectorAll("[data-aba]");
  const paineis = {
    entrar: document.getElementById("painel-entrar"),
    criar: document.getElementById("painel-criar"),
  };

  function mostrarAba(nome) {
    abas.forEach((b) => b.classList.toggle("ativa", b.dataset.aba === nome));
    Object.entries(paineis).forEach(([chave, el]) => {
      if (el) el.hidden = chave !== nome;
    });
  }

  abas.forEach((b) => (b.onclick = () => mostrarAba(b.dataset.aba)));

  const params = new URLSearchParams(location.search);
  if (params.get("recuperar") === "1" && formNovaSenha) {
    mostrarAba("entrar");
    document.getElementById("bloco-entrar").hidden = true;
    formNovaSenha.hidden = false;
  }

  // Entrar
  if (form) {
    form.onsubmit = async (e) => {
      e.preventDefault();
      const botao = form.querySelector("button[type=submit]");
      botao.disabled = true;
      botao.textContent = "Entrando...";
      try {
        await entrar(
          document.getElementById("entrar-email").value,
          document.getElementById("entrar-senha").value
        );
        location.href = "index.html";
      } catch (erro) {
        aviso(erro.message, "erro");
        botao.disabled = false;
        botao.textContent = "Entrar";
      }
    };
  }

  // Criar conta
  if (formCadastro) {
    formCadastro.onsubmit = async (e) => {
      e.preventDefault();
      const botao = formCadastro.querySelector("button[type=submit]");
      botao.disabled = true;
      botao.textContent = "Criando conta...";
      try {
        const r = await criarConta(
          document.getElementById("cadastro-nome").value,
          document.getElementById("cadastro-email").value,
          document.getElementById("cadastro-senha").value,
          document.getElementById("cadastro-empresa").value
        );
        if (r.confirmarEmail) {
          aviso("Conta criada! Confirme o cadastro no seu e-mail.", "ok");
          formCadastro.reset();
        } else {
          location.href = "index.html";
        }
      } catch (erro) {
        aviso(erro.message, "erro");
      }
      botao.disabled = false;
      botao.textContent = "Criar conta";
    };
  }

  // Recuperar senha
  const linkEsqueci = document.getElementById("link-esqueci");
  if (linkEsqueci) {
    linkEsqueci.onclick = async (e) => {
      e.preventDefault();
      try {
        await recuperarSenha(document.getElementById("entrar-email").value);
        aviso("Enviamos um link de recuperação para o seu e-mail.", "ok");
      } catch (erro) {
        aviso(erro.message, "erro");
      }
    };
  }

  // Definir nova senha
  if (formNovaSenha) {
    formNovaSenha.onsubmit = async (e) => {
      e.preventDefault();
      try {
        await definirNovaSenha(document.getElementById("nova-senha").value);
        aviso("Senha atualizada. Redirecionando...", "ok");
        setTimeout(() => location.replace("index.html"), 1500);
      } catch (erro) {
        aviso(erro.message, "erro");
      }
    };
  }

  mostrarAba("entrar");
}
