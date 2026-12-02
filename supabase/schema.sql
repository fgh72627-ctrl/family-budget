-- Наш бюджет: схема базы для Supabase.
-- Вставь весь файл в Supabase → SQL Editor → New query → Run.

create extension if not exists pgcrypto;

create table if not exists households (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text unique not null,
  created_at timestamptz default now()
);

create table if not exists members (
  household_id uuid not null references households on delete cascade,
  user_id uuid not null references auth.users on delete cascade default auth.uid(),
  display_name text,
  created_at timestamptz default now(),
  primary key (household_id, user_id)
);

create table if not exists tx (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references households on delete cascade,
  type text not null check (type in ('exp','inc')),
  amount numeric(12,2) not null check (amount > 0),
  cat text not null,
  note text default '',
  date date not null default current_date,
  by uuid default auth.uid(),
  created_at timestamptz default now()
);
create index if not exists tx_hh_date on tx (household_id, date desc);

create table if not exists shop (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references households on delete cascade,
  name text not null,
  done boolean not null default false,
  by uuid default auth.uid(),
  created_at timestamptz default now()
);

create table if not exists settings (
  household_id uuid not null references households on delete cascade,
  key text not null,
  value jsonb,
  updated_at timestamptz default now(),
  primary key (household_id, key)
);

-- Кто состоит в кошельке
create or replace function is_member(hh uuid) returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from members where household_id = hh and user_id = auth.uid())
$$;

alter table households enable row level security;
alter table members enable row level security;
alter table tx enable row level security;
alter table shop enable row level security;
alter table settings enable row level security;

drop policy if exists hh_read on households;
create policy hh_read on households for select using (is_member(id));

drop policy if exists mem_read on members;
create policy mem_read on members for select using (is_member(household_id));

drop policy if exists tx_all on tx;
create policy tx_all on tx for all using (is_member(household_id)) with check (is_member(household_id));

drop policy if exists shop_all on shop;
create policy shop_all on shop for all using (is_member(household_id)) with check (is_member(household_id));

drop policy if exists set_all on settings;
create policy set_all on settings for all using (is_member(household_id)) with check (is_member(household_id));

-- Создать кошелёк и получить код приглашения
create or replace function create_household(p_name text, p_display text) returns json
language plpgsql security definer set search_path = public as $$
declare h households;
begin
  if auth.uid() is null then raise exception 'Нужно войти'; end if;
  insert into households (name, code)
  values (coalesce(nullif(trim(p_name),''),'Наш бюджет'), upper(substr(md5(gen_random_uuid()::text),1,6)))
  returning * into h;
  insert into members (household_id, user_id, display_name) values (h.id, auth.uid(), left(p_display,40));
  return json_build_object('id', h.id, 'code', h.code);
end $$;

-- Подключиться к кошельку по коду
create or replace function join_household(p_code text, p_display text) returns json
language plpgsql security definer set search_path = public as $$
declare h households;
begin
  if auth.uid() is null then raise exception 'Нужно войти'; end if;
  select * into h from households where code = upper(trim(p_code));
  if h.id is null then raise exception 'Код не найден'; end if;
  if (select count(*) from members where household_id = h.id) >= 6 then raise exception 'В кошельке уже много участников'; end if;
  insert into members (household_id, user_id, display_name) values (h.id, auth.uid(), left(p_display,40))
  on conflict (household_id, user_id) do update set display_name = excluded.display_name;
  return json_build_object('id', h.id, 'code', h.code);
end $$;

grant usage on schema public to authenticated;
grant select on households, members to authenticated;
grant select, insert, update, delete on tx, shop, settings to authenticated;
grant execute on function is_member(uuid) to authenticated;
grant execute on function create_household(text,text) to authenticated;
grant execute on function join_household(text,text) to authenticated;

-- Живая синхронизация между телефонами
do $$ begin
  alter publication supabase_realtime add table tx, shop, settings, members;
exception when duplicate_object then null; end $$;
