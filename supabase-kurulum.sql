-- YKS Koçluk · @acilinbenogretmennim
-- Supabase > SQL Editor > New query: bu dosyanın tamamını yapıştırıp "Run" deyin. Bir kez çalıştırmanız yeterli.

-- 1) Kullanıcı profilleri (koç / öğrenci)
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text,
  role text not null default 'ogrenci',
  created_at timestamptz not null default now()
);

-- 2) Öğrenciler: her öğrenci bir koça ait; user_id öğrencinin kendi giriş hesabı
create table if not exists public.students (
  id text primary key,
  coach_id uuid not null references auth.users on delete cascade,
  user_id uuid references auth.users on delete set null,
  email text,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3) Kayıtlar: plan, konular, kitaplar, denemeler, hedefler, görüşmeler
create table if not exists public.docs (
  student_id text not null references public.students on delete cascade,
  kind text not null,
  id text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (student_id, kind, id)
);

-- Yardımcı fonksiyonlar
create or replace function public.is_coach() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'koc')
$$;

create or replace function public.coach_of(sid text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from students where id = sid and coach_id = auth.uid())
$$;

create or replace function public.student_of(sid text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from students where id = sid and user_id = auth.uid())
$$;

-- Siteye ilk kayıt olan kişi KOÇ olur; sonrakiler öğrenci. Öğrencinin e-postası koçun girdiği e-postayla eşleşirse hesabı bağlanır.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, email, role)
  values (new.id, lower(new.email),
          case when not exists (select 1 from profiles where role = 'koc') then 'koc' else 'ogrenci' end)
  on conflict (id) do nothing;
  update students set user_id = new.id where lower(email) = lower(new.email) and user_id is null;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Koç öğrencinin e-postasını girince/değiştirince, o e-postayla açılmış hesap varsa bağlanır.
create or replace function public.link_student() returns trigger
language plpgsql security definer set search_path = public, auth as $$
begin
  new.email := nullif(lower(trim(coalesce(new.data->>'email', new.email, ''))), '');
  if tg_op = 'INSERT' or new.email is distinct from old.email then
    new.user_id := (select u.id from auth.users u where lower(u.email) = new.email limit 1);
  end if;
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists students_link on public.students;
create trigger students_link before insert or update on public.students
  for each row execute function public.link_student();

-- Güvenlik kuralları (herkes yalnızca kendi verisini görür)
alter table public.profiles enable row level security;
alter table public.students enable row level security;
alter table public.docs enable row level security;

drop policy if exists "profil kendisi" on public.profiles;
create policy "profil kendisi" on public.profiles for select using (id = auth.uid());

drop policy if exists "ogrenci oku" on public.students;
create policy "ogrenci oku" on public.students for select using (coach_id = auth.uid() or user_id = auth.uid());
drop policy if exists "ogrenci ekle" on public.students;
create policy "ogrenci ekle" on public.students for insert with check (coach_id = auth.uid() and public.is_coach());
drop policy if exists "ogrenci guncelle" on public.students;
create policy "ogrenci guncelle" on public.students for update using (coach_id = auth.uid()) with check (coach_id = auth.uid());
drop policy if exists "ogrenci sil" on public.students;
create policy "ogrenci sil" on public.students for delete using (coach_id = auth.uid());

-- Görüşme notlarını yalnızca koç görür; diğer kayıtları öğrenci de okuyup yazabilir.
drop policy if exists "kayit oku" on public.docs;
create policy "kayit oku" on public.docs for select
  using (public.coach_of(student_id) or (public.student_of(student_id) and kind <> 'gorusmeler'));
drop policy if exists "kayit ekle" on public.docs;
create policy "kayit ekle" on public.docs for insert
  with check (public.coach_of(student_id) or (public.student_of(student_id) and kind <> 'gorusmeler'));
drop policy if exists "kayit guncelle" on public.docs;
create policy "kayit guncelle" on public.docs for update
  using (public.coach_of(student_id) or (public.student_of(student_id) and kind <> 'gorusmeler'))
  with check (public.coach_of(student_id) or (public.student_of(student_id) and kind <> 'gorusmeler'));
drop policy if exists "kayit sil" on public.docs;
create policy "kayit sil" on public.docs for delete
  using (public.coach_of(student_id) or (public.student_of(student_id) and kind in ('plan','hedefler')));

-- Canlı güncelleme (öğrenci işaretleyince koç ekranı anında yenilenir)
do $$ begin
  begin alter publication supabase_realtime add table public.students; exception when others then null; end;
  begin alter publication supabase_realtime add table public.docs; exception when others then null; end;
end $$;

-- Tanıtım sayfasından gelen başvurular
create table if not exists public.basvurular (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  ad text not null check (char_length(ad) between 2 and 80),
  telefon text check (char_length(telefon) <= 30),
  email text check (char_length(email) <= 120),
  sinif text check (char_length(sinif) <= 30),
  alan text check (char_length(alan) <= 30),
  paket text check (char_length(paket) <= 40),
  mesaj text check (char_length(mesaj) <= 1000),
  durum text not null default 'yeni',
  check (coalesce(telefon,'') <> '' or coalesce(email,'') <> '')
);
alter table public.basvurular enable row level security;
drop policy if exists "basvuru gonder" on public.basvurular;
create policy "basvuru gonder" on public.basvurular for insert to anon, authenticated with check (durum = 'yeni');
drop policy if exists "basvuru oku" on public.basvurular;
create policy "basvuru oku" on public.basvurular for select using (public.is_coach());
drop policy if exists "basvuru guncelle" on public.basvurular;
create policy "basvuru guncelle" on public.basvurular for update using (public.is_coach()) with check (public.is_coach());
drop policy if exists "basvuru sil" on public.basvurular;
create policy "basvuru sil" on public.basvurular for delete using (public.is_coach());
grant insert on public.basvurular to anon;
grant select, insert, update, delete on public.basvurular to authenticated;
