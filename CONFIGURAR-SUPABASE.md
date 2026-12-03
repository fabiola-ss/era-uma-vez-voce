# Configurar o Supabase

Passos feitos uma vez, no painel do Supabase (supabase.com/dashboard), projeto `Era-Uma-Vez-Você`.

## 1. Criar as tabelas

1. Menu da esquerda: **SQL Editor** → **New query**.
2. Cole todo o conteúdo de `supabase/migrations/0001_inicial.sql`.
3. Clique em **Run**. Deve aparecer "Success. No rows returned".

Cria as tabelas `criancas`, `historias` e `diario`, com as regras de segurança (cada família só vê os próprios dados).

## 2. E-mail com código, em português

O login é por código de 6 números (funciona dentro do app instalado no iPhone, ao contrário do link).

1. **Authentication** → **Emails** (ou Email Templates) → **Magic Link**.
2. Assunto: `Seu código do Era Uma Vez Você`
3. Corpo: apague o que estiver e cole o conteúdo de `supabase/email-codigo.html`.
4. **Save**.

## 3. Endereços permitidos

**Authentication** → **URL Configuration**:

- **Site URL**: o endereço do app publicado (ex.: `https://era-uma-vez-voce.vercel.app`). Enquanto não publicar, use `http://localhost:3000`.

## 4. Envio de e-mails (antes de lançar)

O Supabase gratuito envia poucos e-mails por hora, só para testes. Antes de rodar anúncios, configurar um serviço de e-mail próprio em **Authentication** → **Emails** → **SMTP Settings** (ex.: Resend ou Brevo).

## Chaves

- `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: públicas, ficam em `.env.local` e na hospedagem.
- Chave **secret** e senha do banco: nunca no código, nunca no chat. Só nas variáveis de ambiente da hospedagem, quando for preciso.
