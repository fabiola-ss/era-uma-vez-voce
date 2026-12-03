-- Era Uma Vez Você: estrutura inicial do banco.
-- Como usar: Supabase > SQL Editor > New query > colar tudo > Run.
-- Pode rodar de novo sem estragar nada.

-- Crianças de cada família ------------------------------------------------
create table if not exists public.criancas (
  id uuid primary key default gen_random_uuid(),
  familia_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  nome text not null check (char_length(nome) between 1 and 30),
  apelido text not null default '' check (char_length(apelido) <= 20),
  idade smallint not null check (idade between 2 and 8),
  genero text not null default 'neutro' check (genero in ('menino', 'menina', 'neutro')),
  personalidade text[] not null default '{}',
  cores text[] not null default '{}',
  temas text[] not null default '{}',
  animal_favorito text not null default '' check (char_length(animal_favorito) <= 30),
  objeto_querido text not null default '' check (char_length(objeto_querido) <= 40),
  pessoas jsonb not null default '[]',
  momentos text[] not null default '{}',
  momento_livre text not null default '' check (char_length(momento_livre) <= 200),
  duracao smallint not null default 5 check (duracao in (5, 8, 10, 15)),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create index if not exists criancas_familia_idx on public.criancas (familia_id);

-- Histórias geradas -----------------------------------------------------------
create table if not exists public.historias (
  id uuid primary key default gen_random_uuid(),
  familia_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  crianca_id uuid not null references public.criancas (id) on delete cascade,
  titulo text not null,
  minutos smallint not null,
  paragrafos text[] not null,
  licao text not null,
  palavras jsonb not null default '[]',
  perguntas text[] not null default '{}',
  tema_pedido text not null default '',
  favorita boolean not null default false,
  -- Custo de IA, para o painel administrativo.
  tokens_entrada integer not null default 0,
  tokens_saida integer not null default 0,
  criado_em timestamptz not null default now()
);

create index if not exists historias_familia_idx on public.historias (familia_id, criado_em desc);
create index if not exists historias_crianca_idx on public.historias (crianca_id, criado_em desc);

-- Diário de memórias (uma anotação por história) ------------------------------
create table if not exists public.diario (
  historia_id uuid primary key references public.historias (id) on delete cascade,
  familia_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  texto text not null default '' check (char_length(texto) <= 2000),
  atualizado_em timestamptz not null default now()
);

-- Atualiza "atualizado_em" sozinho ---------------------------------------------
create or replace function public.tocar_atualizado_em() returns trigger
language plpgsql as $$
begin
  new.atualizado_em = now();
  return new;
end $$;

drop trigger if exists criancas_tocar on public.criancas;
create trigger criancas_tocar before update on public.criancas
  for each row execute function public.tocar_atualizado_em();

drop trigger if exists diario_tocar on public.diario;
create trigger diario_tocar before update on public.diario
  for each row execute function public.tocar_atualizado_em();

-- Segurança: cada família só vê e mexe nos próprios dados ----------------------
alter table public.criancas enable row level security;
alter table public.historias enable row level security;
alter table public.diario enable row level security;

drop policy if exists "familia ve suas criancas" on public.criancas;
create policy "familia ve suas criancas" on public.criancas
  for all to authenticated
  using (familia_id = (select auth.uid()))
  with check (familia_id = (select auth.uid()));

-- Histórias: a família lê, marca favorita e apaga. Criar é só pelo servidor
-- (o gerador), para ninguém inventar histórias ou burlar o limite do plano.
drop policy if exists "familia le suas historias" on public.historias;
create policy "familia le suas historias" on public.historias
  for select to authenticated
  using (familia_id = (select auth.uid()));

drop policy if exists "familia atualiza suas historias" on public.historias;
create policy "familia atualiza suas historias" on public.historias
  for update to authenticated
  using (familia_id = (select auth.uid()))
  with check (familia_id = (select auth.uid()));

drop policy if exists "familia apaga suas historias" on public.historias;
create policy "familia apaga suas historias" on public.historias
  for delete to authenticated
  using (familia_id = (select auth.uid()));

-- Na atualização, a família só pode mudar o campo "favorita".
revoke update on public.historias from authenticated;
grant update (favorita) on public.historias to authenticated;

drop policy if exists "familia cuida do seu diario" on public.diario;
create policy "familia cuida do seu diario" on public.diario
  for all to authenticated
  using (familia_id = (select auth.uid()))
  with check (
    familia_id = (select auth.uid())
    and exists (
      select 1 from public.historias h
      where h.id = historia_id and h.familia_id = (select auth.uid())
    )
  );

-- Limite de crianças por família (evita abuso).
create or replace function public.limitar_criancas() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.criancas where familia_id = new.familia_id) >= 6 then
    raise exception 'Limite de 6 crianças por família.';
  end if;
  return new;
end $$;

drop trigger if exists criancas_limite on public.criancas;
create trigger criancas_limite before insert on public.criancas
  for each row execute function public.limitar_criancas();
