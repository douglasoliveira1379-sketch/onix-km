# Ônix KM

Painel de telemetria para **Euro Truck Simulator 2** e **American Truck Simulator**, com contas de motorista, histórico de entregas, frota, ranking e dados ao vivo enviados pelo jogo.

## Estrutura

```
onix-km/
├── index.html          painel do motorista
├── login.html          entrar, criar conta e recuperar senha
├── css/style.css       visual do site
├── js/supabase.js      conexão com o Supabase e utilidades
├── js/auth.js          cadastro, login e sessão
├── js/dashboard.js     viagens, frota e estatísticas
├── js/telemetry.js     dados ao vivo do jogo
├── CNAME               onixkm.com.br
└── supabase/database.sql   estrutura do banco (já executado)
```

## Publicar no GitHub Pages

1. Envie todos estes arquivos para a raiz do repositório, na branch `main`.
2. No GitHub, abra **Settings > Pages**.
3. Em **Source**, escolha **Deploy from a branch** e selecione `main` / `root`.
4. Salve. O site fica disponível em `https://onixkm.com.br` depois que o DNS estiver apontado.

## Configuração no Supabase

Em **Authentication > URL Configuration**:

- **Site URL:** `https://onixkm.com.br`
- **Redirect URLs:** adicione `https://onixkm.com.br/login.html`

Sem isso, os e-mails de confirmação e de recuperação de senha não voltam para o site.

## Testar no seu computador

Os arquivos usam módulos JavaScript, então não bastam abrir o `index.html` com duplo clique. Rode um servidor local dentro da pasta:

```bash
python -m http.server 5500
```

Depois abra `http://localhost:5500/login.html`. Para o teste local funcionar, inclua também `http://localhost:5500/login.html` nas Redirect URLs do Supabase.

## Próximas etapas

1. Aplicativo local para Windows que lê a telemetria do ETS2 e grava nas tabelas `telemetria` e `viagens_ativas`.
2. Ranking público entre todos os motoristas.
3. Gráficos de velocidade, combustível e dano por viagem.

## Segurança


- A chave usada no site é a **publicável**, feita para o navegador.
- Nunca coloque a chave `service_role` no site nem no repositório.
- As tabelas têm RLS ativado: cada motorista acessa apenas os próprios dados.
