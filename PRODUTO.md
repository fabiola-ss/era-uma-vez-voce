# Era Uma Vez Você

App de histórias infantis personalizadas para a hora de dormir. A criança é a protagonista, e cada noite termina com um momento de conexão entre pais e filhos.

## Promessa

"Seu filho é o herói da história de hoje, e cada noite termina com um aprendizado que vocês compartilham."

## Público

- Pais e mães de crianças de **2 a 8 anos**.
- Aquisição por **tráfego pago** (Meta Ads).

## Formato

- **Web app instalável (PWA):** a pessoa recebe um link, abre no celular e adiciona à tela inicial. Sem Play Store e sem App Store.
- **Versão 1 só com texto.** Ilustrações e narração em áudio ficam para a versão 2.

## Modelo de cobrança (a validar nos anúncios)

| Item | Sugestão | Função |
|---|---|---|
| Entrada | R$ 37 a R$ 47 | Paga o custo do anúncio. Inclui perfil da criança e as primeiras histórias. |
| Mensalidade | R$ 14,90 a R$ 19,90 | Gera o lucro recorrente. |
| Anual (opcional) | R$ 97 a R$ 127 | Caixa à vista para reinvestir em tráfego; menos cancelamento. |

Pagamento pela **Kiwify** (assinatura). A Kiwify avisa o app por webhook, e o acesso é liberado ou bloqueado automaticamente.

Observação: com R$ 8/mês, a taxa fixa por cobrança consome quase metade do valor. Ver conta no histórico da conversa.

## Funcionalidades da versão 1

### Para os pais
1. **Conta e login** (e-mail com link mágico; sem senha para lembrar).
2. **Vários filhos por conta**, cada um com seu perfil.
3. **Questionário do perfil da criança** (editável):
   - nome, apelido, idade;
   - personalidade (corajosa, tímida, curiosa, agitada, carinhosa...);
   - cores, animais e temas favoritos (galáxia, dinossauros, fundo do mar, fadas...);
   - pessoas importantes (irmãos, avós, amigos, pet);
   - opcional: algo que a criança está vivendo (medo do escuro, irmão chegando, escola nova, desfralde).
4. **Gerar história**: escolher tema, situação ou "surpresa", e duração (5, 10 ou 15 minutos).
5. **Modo leitura noturno**: tela escura, letra grande, sem distrações.
6. **Fechamento da noite**:
   - a lição da história;
   - a palavra nova do dia, com significado simples;
   - 2 ou 3 perguntas para conversar com a criança.
7. **Diário de memórias**: o pai anota o que a criança respondeu.
8. **Biblioteca**: histórias salvas e favoritas por criança.

### Para a administração
9. **Painel administrativo**: clientes, status da assinatura, histórias geradas e custo de IA.
10. **Limites por plano**: quantidade de histórias por mês.

## Regras das histórias

- Linguagem adequada à idade (frases mais curtas para 2 a 4 anos).
- Nada assustador, violento ou triste demais; final sempre tranquilo e acolhedor, que ajude a dormir.
- A criança é sempre a protagonista e age com qualidades positivas.
- Respeitar os gostos e as pessoas do perfil.
- Português do Brasil.

## Histórias por idade e palavras novas

Cada história se adapta à faixa de idade da criança (regras completas em `src/lib/idade.ts`):

| Faixa | Frases | Enredo | Palavras novas | Durações |
|---|---|---|---|---|
| 2 e 3 anos | até 8 palavras, repetição e sons | dia a dia, sem conflito | 1, concreta (ex.: girassol) | 5 ou 8 min |
| 4 e 5 anos | até 12 palavras, diálogos simples | pequeno problema resolvido, sentimentos nomeados | 2 (ex.: constelação, sussurrar) | 5, 8 ou 10 min |
| 6 a 8 anos | até 18 palavras, descrições | aventura leve com desafio e decisões | 3 (ex.: persistente, horizonte) | 5, 10 ou 15 min |

As palavras novas aparecem naturalmente na história e, no fim, cada uma ganha um significado simples e uma frase "para usar amanhã".

## Privacidade (LGPD)

- Coletar só o necessário (não pedir foto, sobrenome nem endereço da criança).
- Termos de uso e política de privacidade claros.
- Opção de apagar a conta e todos os dados.

## Arquitetura

| Parte | Ferramenta |
|---|---|
| App (PWA) | Next.js |
| Login e banco de dados | Supabase |
| Geração das histórias | API do Claude |
| Pagamento e assinatura | Kiwify (webhook) |
| Hospedagem | Vercel |

## Versão 2 (depois)

- Ilustrações em cada história.
- Narração em áudio.
- Livro impresso com as histórias favoritas.
- Lembrete de "hora da história".

## Etapas de construção

1. Documento do produto (este arquivo).
2. Base do app: visual, login, instalação na tela inicial.
3. Questionário e perfis das crianças.
4. Gerador de histórias.
5. Modo leitura e fechamento da noite.
6. Biblioteca e diário.
7. Integração com a Kiwify.
8. Painel administrativo.
9. Publicação.
