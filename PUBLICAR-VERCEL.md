# Publicar na Vercel

O GitHub guarda o código. A Vercel roda o app de verdade (com servidor, que o gerador de histórias precisa).
A cada envio para o GitHub, a Vercel publica a versão nova sozinha.

## 1. Criar a chave da Anthropic (a IA que escreve as histórias)

1. Entre em **console.anthropic.com** e crie a conta.
2. **Billing**: coloque um cartão e compre créditos (US$ 5–10 dá para muitos testes).
3. Em **Settings → Limits**, defina um limite mensal de gasto (ex.: US$ 20) para não ter surpresa.
4. **API Keys → Create Key**, nome `era-uma-vez-vercel`. Copie a chave (começa com `sk-ant-`).
   Não cole a chave em nenhum chat: ela vai direto na Vercel, no passo 3.

## 2. Pegar a chave secreta do Supabase

Supabase → **Project Settings → API Keys → Secret keys** → copie (começa com `sb_secret_`).
Se não houver uma, clique em **Add new secret key**.

## 3. Importar o projeto na Vercel

1. Entre em **vercel.com** com a conta do GitHub (**Continue with GitHub**). Plano **Hobby** (grátis) serve para começar.
2. **Add New… → Project** → escolha o repositório `era-uma-vez-voce` → **Import**.
   (Se ele não aparecer: **Adjust GitHub App Permissions** e libere o repositório.)
3. Antes de clicar em Deploy, abra **Environment Variables** e adicione as quatro:

   | Nome | Valor |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | `https://kmcvijrycxawazrqbevw.supabase.co` |
   | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `sb_publishable_dz_LP86eJkpO6Qk4kyVy8A_Ze-1Noh3` |
   | `SUPABASE_SECRET_KEY` | a chave `sb_secret_...` do passo 2 |
   | `ANTHROPIC_API_KEY` | a chave `sk-ant-...` do passo 1 |

4. **Deploy**. Em 1–2 minutos aparece o endereço, algo como `era-uma-vez-voce.vercel.app`.

## 4. Avisar o Supabase do endereço novo

Supabase → **Authentication → URL Configuration**:

- **Site URL**: `https://era-uma-vez-voce.vercel.app` (o endereço que a Vercel deu).
- **Redirect URLs**: adicionar `https://era-uma-vez-voce.vercel.app/nova-senha`.

## 5. Testar no celular

1. Abra o endereço no celular, crie a conta, preencha o perfil da criança.
2. Toque em **Criar a história**. Leva por volta de um minuto.
3. Instale: no Android, **Instalar app**; no iPhone, Safari → Compartilhar → **Adicionar à Tela de Início**.

## Se algo der errado

- Vercel → projeto → **Logs**: mostra os erros do gerador (sem mostrar as chaves).
- "O gerador ainda não foi configurado": falta `ANTHROPIC_API_KEY` (depois de adicionar, faça **Redeploy**).
- Erro ao guardar a história: confira `SUPABASE_SECRET_KEY`.

## Depois: domínio próprio

Vercel → projeto → **Settings → Domains** → adicionar `eraumavezvoce.online` e seguir as instruções de DNS.
Depois, trocar a Site URL e as Redirect URLs no Supabase pelo domínio novo.
