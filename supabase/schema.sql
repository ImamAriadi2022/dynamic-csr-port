-- Run in Supabase SQL Editor. After creating the first Auth user, run the
-- final INSERT with that user's UUID to grant administrator access.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create or replace function public.is_portfolio_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admin_users where user_id = (select auth.uid()));
$$;
revoke all on function public.is_portfolio_admin() from public;
grant execute on function public.is_portfolio_admin() to anon, authenticated;

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(), full_name text not null default 'Dian Fatonah',
  professional_title text not null default 'Professional Career Candidate', headline text not null default 'Teknologi, analisis, dan pengelolaan informasi.',
  biography text not null default '', location text not null default 'Punggur, Lampung Tengah, Lampung', email text not null default '', phone text not null default '',
  profile_image text, cv_file text, availability_status text not null default 'Fresh Graduate', is_published boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create unique index if not exists profiles_singleton_idx on public.profiles ((true));
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(), position text not null, organization text not null, location text not null default '', employment_type text not null default '',
  start_date date, end_date date, is_current boolean not null default false, description text not null default '', responsibilities text[] not null default '{}', achievements text[] not null default '{}',
  display_order integer not null default 0, is_published boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  constraint experience_dates_valid check (end_date is null or start_date is null or end_date >= start_date)
);
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(), title text not null, slug text not null unique, description text not null default '', category text not null default '', role text not null default '', technologies text[] not null default '{}',
  thumbnail text, gallery text[] not null default '{}', project_url text, github_url text, start_date date, end_date date, is_featured boolean not null default false,
  display_order integer not null default 0, is_published boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  constraint project_dates_valid check (end_date is null or start_date is null or end_date >= start_date),
  constraint project_slug_valid check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint project_urls_valid check ((project_url is null or project_url ~* '^https?://') and (github_url is null or github_url ~* '^https?://'))
);
create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(), name text not null, issuer text not null, credential_id text, credential_url text, certificate_image text,
  issue_date date, expiration_date date, display_order integer not null default 0, is_published boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  constraint certification_dates_valid check (expiration_date is null or issue_date is null or expiration_date >= issue_date)
  ,constraint credential_url_valid check (credential_url is null or credential_url ~* '^https?://')
);
create table if not exists public.education (
  id uuid primary key default gen_random_uuid(), institution text not null default 'Universitas Lampung', degree text not null default 'S1', major text not null default 'Teknik Informatika',
  start_year integer, end_year integer, description text not null default '', is_graduated boolean not null default true, display_order integer not null default 0,
  is_published boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  constraint education_years_valid check (end_year is null or start_year is null or end_year >= start_year)
);
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(), name text not null, category text not null, description text not null default '', display_order integer not null default 0,
  is_published boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.social_links (
  id uuid primary key default gen_random_uuid(), platform text not null, url text not null, display_order integer not null default 0, is_published boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), constraint social_url_valid check (url ~* '^https?://')
);
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(), setting_key text not null unique, setting_value jsonb not null default '{}'::jsonb, updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at() returns trigger
language plpgsql set search_path = '' as $$ begin new.updated_at = now(); return new; end $$;
do $$ declare t text; begin
  foreach t in array array['profiles','experiences','projects','certifications','education','skills','social_links','site_settings'] loop
    execute format('drop trigger if exists set_updated_at on public.%I', t);
    execute format('create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()', t);
  end loop;
end $$;

create index if not exists experiences_order_idx on public.experiences(display_order, start_date desc);
create index if not exists projects_order_idx on public.projects(display_order, created_at desc);
create index if not exists projects_category_idx on public.projects(category);
create index if not exists certifications_order_idx on public.certifications(display_order, issue_date desc);
create index if not exists education_order_idx on public.education(display_order);
create index if not exists skills_category_idx on public.skills(category, display_order);
create index if not exists social_links_order_idx on public.social_links(display_order);

do $$ declare t text; begin
  foreach t in array array['profiles','experiences','projects','certifications','education','skills','social_links','site_settings','admin_users'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists admin_all on public.%I', t);
    execute format('create policy admin_all on public.%I for all to authenticated using (public.is_portfolio_admin()) with check (public.is_portfolio_admin())', t);
  end loop;
end $$;
do $$ declare t text; begin
  foreach t in array array['profiles','experiences','projects','certifications','education','skills','social_links'] loop
    execute format('drop policy if exists public_read_published on public.%I', t);
    execute format('create policy public_read_published on public.%I for select to anon, authenticated using (is_published = true or public.is_portfolio_admin())', t);
  end loop;
end $$;
drop policy if exists public_read_settings on public.site_settings;
create policy public_read_settings on public.site_settings for select to anon, authenticated using (setting_key = 'career_interests' or public.is_portfolio_admin());
revoke all on all tables in schema public from anon, authenticated;
grant select on public.profiles, public.experiences, public.projects, public.certifications, public.education, public.skills, public.social_links to anon, authenticated;
grant select on public.site_settings to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;

insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types) values
 ('profile-assets','profile-assets',false,10485760,array['image/jpeg','image/png','image/webp']),
 ('project-assets','project-assets',false,10485760,array['image/jpeg','image/png','image/webp']),
 ('certification-assets','certification-assets',false,10485760,array['image/jpeg','image/png','image/webp','application/pdf']),
 ('cv-documents','cv-documents',false,10485760,array['application/pdf'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists public_read_assets on storage.objects;
drop policy if exists admin_manage_assets on storage.objects;
create policy public_read_assets on storage.objects for select to anon, authenticated using (
 (bucket_id = 'profile-assets' and exists(select 1 from public.profiles where profile_image = name and is_published)) or
 (bucket_id = 'project-assets' and exists(select 1 from public.projects where is_published and (thumbnail = name or name = any(gallery)))) or
 (bucket_id = 'certification-assets' and exists(select 1 from public.certifications where certificate_image = name and is_published)) or
 (bucket_id = 'cv-documents' and exists(select 1 from public.profiles where cv_file = name and is_published))
);
create policy admin_manage_assets on storage.objects for all to authenticated using (bucket_id in ('profile-assets','project-assets','certification-assets','cv-documents') and public.is_portfolio_admin()) with check (bucket_id in ('profile-assets','project-assets','certification-assets','cv-documents') and public.is_portfolio_admin());

insert into public.profiles(full_name,professional_title,headline,biography,location,email,phone,availability_status)
select 'Dian Fatonah','Informatics Engineering Graduate','Fresh Graduate in Informatics Engineering with an interest in Technology, Digital Solutions, Data Management, and Professional Operations.','Lulusan S1 Teknik Informatika Universitas Lampung yang memiliki ketertarikan pada pengembangan teknologi digital, pengelolaan informasi, analisis, dan penyelesaian masalah. Memiliki pengalaman dalam pengembangan aplikasi berbasis web, pengelolaan proyek, dokumentasi, serta koordinasi kegiatan organisasi. Terbuka untuk mengembangkan kompetensi dan berkontribusi dalam lingkungan kerja profesional.','Punggur, Lampung Tengah, Lampung, Indonesia','','','Fresh Graduate'
where not exists (select 1 from public.profiles)
on conflict do nothing;
insert into public.education(institution,degree,major,is_graduated,description)
select 'Universitas Lampung','Sarjana (S1)','Teknik Informatika',true,'Fresh Graduate'
where not exists (select 1 from public.education where institution = 'Universitas Lampung' and major = 'Teknik Informatika')
on conflict do nothing;

-- Setelah membuat pengguna di Supabase Auth, berikan akses admin:
-- insert into public.admin_users(user_id) values ('UUID_PENGGUNA_AUTH');
