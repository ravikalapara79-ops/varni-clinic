-- VARNI CLINIC — Production Supabase PostgreSQL Schema
-- Run this SQL in your Supabase Project SQL Editor.
-- Includes Row Level Security (RLS) so patient data is NEVER exposed publicly.

create extension if not exists pgcrypto;

-- 1. Admin profiles table (links Supabase Auth users to clinic admin role)
create table if not exists public.admin_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'admin' check (role in ('admin')),
  created_at timestamptz not null default now()
);

alter table public.admin_profiles enable row level security;

create policy "Admins can view own profile"
  on public.admin_profiles for select
  using (auth.uid() = user_id);

-- Helper function to check admin status safely
create or replace function public.is_clinic_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.admin_profiles where user_id = auth.uid() and role = 'admin'
  );
$$;

-- 2. Single-row Clinic Settings
create table if not exists public.clinic_settings (
  id integer primary key default 1 check (id = 1),
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.clinic_settings enable row level security;

create policy "Public can read clinic settings"
  on public.clinic_settings for select using (true);

create policy "Admins can update clinic settings"
  on public.clinic_settings for all
  using (public.is_clinic_admin()) with check (public.is_clinic_admin());

-- 3. Consultation Fees
create table if not exists public.consultation_fees (
  id text primary key,
  data jsonb not null,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.consultation_fees enable row level security;

create policy "Public can read consultation fees"
  on public.consultation_fees for select using (true);

create policy "Admins can manage consultation fees"
  on public.consultation_fees for all
  using (public.is_clinic_admin()) with check (public.is_clinic_admin());

-- 4. Services
create table if not exists public.clinic_services (
  id text primary key,
  category text not null,
  data jsonb not null,
  is_visible boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.clinic_services enable row level security;

create policy "Public can read visible services"
  on public.clinic_services for select using (is_visible = true or public.is_clinic_admin());

create policy "Admins can manage services"
  on public.clinic_services for all
  using (public.is_clinic_admin()) with check (public.is_clinic_admin());

-- 5. Health Blog Articles
create table if not exists public.health_articles (
  id text primary key,
  slug text not null unique,
  published boolean not null default false,
  data jsonb not null,
  published_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.health_articles enable row level security;

create policy "Public can read published articles"
  on public.health_articles for select using (published = true or public.is_clinic_admin());

create policy "Admins can manage articles"
  on public.health_articles for all
  using (public.is_clinic_admin()) with check (public.is_clinic_admin());

-- 6. Approved Testimonials (zero unverified reviews exposed publicly)
create table if not exists public.patient_testimonials (
  id text primary key,
  approved boolean not null default false,
  data jsonb not null,
  consented_at timestamptz not null default now()
);

alter table public.patient_testimonials enable row level security;

create policy "Public can read only approved testimonials"
  on public.patient_testimonials for select using (approved = true or public.is_clinic_admin());

create policy "Admins can manage testimonials"
  on public.patient_testimonials for all
  using (public.is_clinic_admin()) with check (public.is_clinic_admin());

-- 7. Clinic Media (logo, doctor portrait, clinic photos)
create table if not exists public.clinic_media (
  id text primary key,
  slot text not null unique,
  url text not null,
  alt jsonb not null,
  uploaded_at timestamptz not null default now()
);

alter table public.clinic_media enable row level security;

create policy "Public can view clinic media metadata"
  on public.clinic_media for select using (true);

create policy "Admins can manage clinic media metadata"
  on public.clinic_media for all
  using (public.is_clinic_admin()) with check (public.is_clinic_admin());

-- 8. Appointment Requests (STRICTLY PRIVATE — NEVER readable by public/anon)
create table if not exists public.appointment_requests (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  patient_name text not null,
  age integer not null check (age >= 0 and age <= 120),
  mobile text not null,
  consultation_type text not null check (consultation_type in ('clinic', 'online', 'home_visit', 'emergency_visit')),
  preferred_date date not null,
  preferred_time text not null,
  area text default '',
  notes text default '',
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled', 'completed')),
  language text not null default 'en' check (language in ('en', 'gu')),
  admin_notes text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_appointments_status on public.appointment_requests(status);
create index if not exists idx_appointments_date on public.appointment_requests(preferred_date);

alter table public.appointment_requests enable row level security;

-- Public cannot SELECT, UPDATE, or DELETE appointments.
-- Appointment creation goes through validated Next.js API route using service role key (or safe insert policy).
create policy "Admins can read appointments"
  on public.appointment_requests for select using (public.is_clinic_admin());

create policy "Admins can update appointments"
  on public.appointment_requests for update
  using (public.is_clinic_admin()) with check (public.is_clinic_admin());

create policy "Admins can delete appointments"
  on public.appointment_requests for delete using (public.is_clinic_admin());

-- 9. Laboratory Test Booking Enquiries (STRICTLY PRIVATE)
create table if not exists public.lab_test_enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  patient_name text not null,
  mobile text not null,
  requested_tests text not null,
  home_collection boolean not null default true,
  preferred_date date not null,
  notes text default '',
  status text not null default 'pending' check (status in ('pending', 'contacted', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

alter table public.lab_test_enquiries enable row level security;

create policy "Admins can manage lab enquiries"
  on public.lab_test_enquiries for all
  using (public.is_clinic_admin()) with check (public.is_clinic_admin());

-- 10. Storage Bucket for Clinic Photos & Logo
insert into storage.buckets (id, name, public)
values ('clinic-media', 'clinic-media', true)
on conflict (id) do nothing;

create policy "Public read access for clinic-media"
  on storage.objects for select
  using (bucket_id = 'clinic-media');

create policy "Admins can upload clinic-media"
  on storage.objects for insert
  with check (bucket_id = 'clinic-media' and public.is_clinic_admin());

create policy "Admins can delete clinic-media"
  on storage.objects for delete
  using (bucket_id = 'clinic-media' and public.is_clinic_admin());

-- After creating your admin user in Supabase Auth (Authentication > Users), run:
-- insert into public.admin_profiles (user_id, email, role)
-- values ('YOUR_AUTH_USER_UUID', 'dr.ravi@example.com', 'admin');
