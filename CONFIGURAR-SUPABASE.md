# Configurar o Supabase

Passos feitos uma vez, no painel do Supabase (supabase.com/dashboard), projeto `Era-Uma-Vez-Você`.

## 1. Criar as tabelas

1. Menu da esquerda: **SQL Editor** → **New query**.
2. Cole todo o conteúdo de `supabase/migrations/0001_inicial.sql`.
3. Clique em **Run**. Deve aparecer "Success. No rows returned".

Cria as tabelas `criancas`, `historias` e `diario`, com as regras de segurança (cada família só vê os próprios dados).

## 2. Login com e-mail e senha

O app usa e-mail e senha. Enquanto não houver serviço de e-mail próprio (SMTP), a confirmação de e-mail fica desligada:

- **Authentication** → **Sign In / Providers** → **Email** → desligar **Confirm email** → **Save**.

Quando o domínio e o SMTP estiverem prontos: religar "Confirm email" e personalizar os e-mails
(o modelo em português com código está em `supabase/email-codigo.html`, para o caso de voltarmos ao login por código).

## 3. Endereços permitidos

**Authentication** → **URL Configuration**:

- **Site URL**: o endereço do app publicado (ex.: `https://eraumavezvoce.online`). Enquanto não publicar, use `http://localhost:3000`.
- **Redirect URLs**: adicionar `<endereço do app>/nova-senha` (usado pelo "Esqueci minha senha").

## 4. Envio de e-mails (antes de lançar)

O Supabase gratuito envia poucos e-mails por hora, só para testes. Antes de rodar anúncios, configurar um serviço de e-mail próprio em **Authentication** → **Emails** → **SMTP Settings** (ex.: Resend ou Brevo).

## Chaves

- `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: públicas, ficam em `.env.local` e na hospedagem.
- Chave **secret** e senha do banco: nunca no código, nunca no chat. Só nas variáveis de ambiente da hospedagem, quando for preciso.
