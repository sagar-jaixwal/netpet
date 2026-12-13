-- NETPET initial schema
-- PostgreSQL via Supabase

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Roles
-- ---------------------------------------------------------------------------
create table if not exists public.roles (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  permissions jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint roles_name_check check (char_length(name) between 2 and 64)
);

-- ---------------------------------------------------------------------------
-- Profiles (extends auth.users)
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  avatar_url text,
  role_id uuid references public.roles (id) on delete set null,
  is_active boolean not null default true,
  last_login_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists profiles_role_id_idx on public.profiles (role_id);
create index if not exists profiles_email_idx on public.profiles (email);

-- ---------------------------------------------------------------------------
-- Contact enquiries (public form submissions)
-- ---------------------------------------------------------------------------
create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  subject text not null,
  message text not null,
  status text not null default 'new'
    check (status in ('new', 'in_progress', 'resolved', 'spam')),
  source text not null default 'website',
  ip_hash text,
  user_agent text,
  metadata jsonb not null default '{}'::jsonb,
  assigned_to uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint contact_enquiries_name_len check (char_length(full_name) between 2 and 120),
  constraint contact_enquiries_email_len check (char_length(email) between 5 and 255),
  constraint contact_enquiries_message_len check (char_length(message) between 10 and 5000)
);

create index if not exists contact_enquiries_status_idx on public.contact_enquiries (status);
create index if not exists contact_enquiries_created_at_idx on public.contact_enquiries (created_at desc);
create index if not exists contact_enquiries_email_idx on public.contact_enquiries (email);

-- ---------------------------------------------------------------------------
-- Finance partner enquiries
-- ---------------------------------------------------------------------------
create table if not exists public.finance_partner_enquiries (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  contact_name text not null,
  email text not null,
  phone text not null,
  website text,
  partnership_type text not null
    check (partnership_type in ('lender', 'broker', 'aggregator', 'other')),
  annual_volume text,
  countries text[] not null default '{}',
  message text,
  status text not null default 'new'
    check (status in ('new', 'reviewing', 'approved', 'rejected', 'spam')),
  ip_hash text,
  user_agent text,
  metadata jsonb not null default '{}'::jsonb,
  reviewed_by uuid references public.profiles (id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint finance_partner_company_len check (char_length(company_name) between 2 and 200),
  constraint finance_partner_contact_len check (char_length(contact_name) between 2 and 120)
);

create index if not exists finance_partner_enquiries_status_idx
  on public.finance_partner_enquiries (status);
create index if not exists finance_partner_enquiries_created_at_idx
  on public.finance_partner_enquiries (created_at desc);

-- ---------------------------------------------------------------------------
-- Broker partners
-- ---------------------------------------------------------------------------
create table if not exists public.broker_partners (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  contact_name text not null,
  email text not null unique,
  phone text,
  website text,
  license_number text,
  countries text[] not null default '{}',
  status text not null default 'pending'
    check (status in ('pending', 'active', 'suspended', 'inactive')),
  notes text,
  enquiry_id uuid references public.finance_partner_enquiries (id) on delete set null,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists broker_partners_status_idx on public.broker_partners (status);
create index if not exists broker_partners_company_name_idx on public.broker_partners (company_name);

-- ---------------------------------------------------------------------------
-- Customer leads
-- ---------------------------------------------------------------------------
create table if not exists public.customer_leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  country text,
  product_interest text,
  loan_amount_range text,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'qualified', 'converted', 'lost', 'spam')),
  priority text not null default 'medium'
    check (priority in ('low', 'medium', 'high')),
  source text not null default 'website',
  assigned_partner_id uuid references public.broker_partners (id) on delete set null,
  assigned_to uuid references public.profiles (id) on delete set null,
  notes text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint customer_leads_name_len check (char_length(full_name) between 2 and 120)
);

create index if not exists customer_leads_status_idx on public.customer_leads (status);
create index if not exists customer_leads_created_at_idx on public.customer_leads (created_at desc);
create index if not exists customer_leads_assigned_partner_idx
  on public.customer_leads (assigned_partner_id);
create index if not exists customer_leads_email_idx on public.customer_leads (email);

-- ---------------------------------------------------------------------------
-- Lead activities
-- ---------------------------------------------------------------------------
create table if not exists public.lead_activities (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.customer_leads (id) on delete cascade,
  activity_type text not null
    check (activity_type in ('note', 'call', 'email', 'status_change', 'assignment', 'system')),
  summary text not null,
  details jsonb not null default '{}'::jsonb,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  constraint lead_activities_summary_len check (char_length(summary) between 1 and 1000)
);

create index if not exists lead_activities_lead_id_idx on public.lead_activities (lead_id);
create index if not exists lead_activities_created_at_idx on public.lead_activities (created_at desc);

-- ---------------------------------------------------------------------------
-- Website content (CMS-lite)
-- ---------------------------------------------------------------------------
create table if not exists public.website_content (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  content jsonb not null default '{}'::jsonb,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  updated_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint website_content_slug_check check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

create index if not exists website_content_status_idx on public.website_content (status);

-- ---------------------------------------------------------------------------
-- Activity logs (audit trail)
-- ---------------------------------------------------------------------------
create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles (id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  ip_hash text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists activity_logs_created_at_idx on public.activity_logs (created_at desc);
create index if not exists activity_logs_actor_id_idx on public.activity_logs (actor_id);
create index if not exists activity_logs_entity_idx
  on public.activity_logs (entity_type, entity_id);

-- ---------------------------------------------------------------------------
-- updated_at trigger helper
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger roles_set_updated_at
  before update on public.roles
  for each row execute function public.set_updated_at();

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create trigger contact_enquiries_set_updated_at
  before update on public.contact_enquiries
  for each row execute function public.set_updated_at();

create trigger finance_partner_enquiries_set_updated_at
  before update on public.finance_partner_enquiries
  for each row execute function public.set_updated_at();

create trigger broker_partners_set_updated_at
  before update on public.broker_partners
  for each row execute function public.set_updated_at();

create trigger customer_leads_set_updated_at
  before update on public.customer_leads
  for each row execute function public.set_updated_at();

create trigger website_content_set_updated_at
  before update on public.website_content
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Auto-create profile on signup
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  default_role_id uuid;
begin
  select id into default_role_id from public.roles where name = 'viewer' limit 1;

  insert into public.profiles (id, email, full_name, role_id)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    default_role_id
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
