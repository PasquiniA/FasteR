-- FasteR - schema Supabase. Incollalo nel SQL Editor del progetto e premi Run (una volta sola).

-- 1) Profili: il nome pilota mostrato in classifica (l'email NON viene mai esposta)
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null check (char_length(username) between 3 and 24),
  created_at timestamptz not null default now()
);
create unique index profiles_username_lower on public.profiles (lower(username));
alter table public.profiles enable row level security;
create policy "profili leggibili da tutti" on public.profiles for select using (true);
create policy "ognuno modifica il proprio profilo" on public.profiles for update
  using (auth.uid() = id) with check (auth.uid() = id);

-- crea il profilo in automatico alla registrazione (se il nome e' gia' preso aggiunge un suffisso)
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare base text := coalesce(nullif(trim(new.raw_user_meta_data ->> 'username'), ''), 'pilota');
        u text := base;
begin
  if exists (select 1 from public.profiles where lower(username) = lower(u)) then
    u := left(base, 19) || '_' || substr(new.id::text, 1, 4);
  end if;
  insert into public.profiles (id, username) values (new.id, u);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- 2) Tempi pubblicati
create table public.lap_times (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  circuit text not null check (char_length(trim(circuit)) between 2 and 80),
  bike_type text not null check (bike_type in ('Minigp', 'PitBike', 'Moto stradale')),
  tuning text not null check (tuning in ('STOCK', 'PREPARATO')),
  displacement_cc integer not null check (displacement_cc between 10 and 2000),
  lap_time_ms integer not null check (lap_time_ms between 10000 and 600000),
  track_condition text check (track_condition in ('Asciutto', 'Bagnato')),
  created_at timestamptz not null default now()
);
create index lap_times_rank on public.lap_times (circuit, bike_type, tuning, lap_time_ms);
alter table public.lap_times enable row level security;
create policy "classifica pubblica" on public.lap_times for select using (true);
create policy "pubblica solo a proprio nome" on public.lap_times for insert to authenticated
  with check (auth.uid() = user_id);
create policy "cancella solo i propri tempi" on public.lap_times for delete to authenticated
  using (auth.uid() = user_id);

-- 3) Vista per la classifica (con il nome pilota)
create view public.leaderboard with (security_invoker = on) as
  select t.id, t.user_id, p.username, t.circuit, t.bike_type, t.tuning,
         t.displacement_cc, t.lap_time_ms, t.created_at, t.track_condition
  from public.lap_times t join public.profiles p on p.id = t.user_id;
grant select on public.leaderboard to anon, authenticated;
