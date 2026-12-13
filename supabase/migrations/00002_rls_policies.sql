-- NETPET Row Level Security policies

-- ---------------------------------------------------------------------------
-- Helper: check if current user is an admin/staff role
-- Never trust client-supplied roles; always resolve from profiles + roles.
-- ---------------------------------------------------------------------------
create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles p
    join public.roles r on r.id = p.role_id
    where p.id = auth.uid()
      and p.is_active = true
      and r.name in ('admin', 'manager', 'agent')
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles p
    join public.roles r on r.id = p.role_id
    where p.id = auth.uid()
      and p.is_active = true
      and r.name = 'admin'
  );
$$;

-- ---------------------------------------------------------------------------
-- Enable RLS on all sensitive tables
-- ---------------------------------------------------------------------------
alter table public.roles enable row level security;
alter table public.profiles enable row level security;
alter table public.contact_enquiries enable row level security;
alter table public.finance_partner_enquiries enable row level security;
alter table public.broker_partners enable row level security;
alter table public.customer_leads enable row level security;
alter table public.lead_activities enable row level security;
alter table public.website_content enable row level security;
alter table public.activity_logs enable row level security;

-- ---------------------------------------------------------------------------
-- Roles
-- ---------------------------------------------------------------------------
create policy "Staff can read roles"
  on public.roles for select
  to authenticated
  using (public.is_staff());

create policy "Admins can manage roles"
  on public.roles for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Profiles
-- ---------------------------------------------------------------------------
create policy "Users can read own profile"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id or public.is_staff());

create policy "Users can update own profile basics"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role_id is not distinct from (
      select role_id from public.profiles where id = auth.uid()
    )
  );

create policy "Admins can manage profiles"
  on public.profiles for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Contact enquiries
-- Public inserts go through service role / server route (recommended).
-- Anonymous insert policy is intentionally NOT granted for spam control;
-- Route Handlers use the service role after Zod + rate-limit checks.
-- ---------------------------------------------------------------------------
create policy "Staff can read contact enquiries"
  on public.contact_enquiries for select
  to authenticated
  using (public.is_staff());

create policy "Staff can update contact enquiries"
  on public.contact_enquiries for update
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- ---------------------------------------------------------------------------
-- Finance partner enquiries
-- ---------------------------------------------------------------------------
create policy "Staff can read finance partner enquiries"
  on public.finance_partner_enquiries for select
  to authenticated
  using (public.is_staff());

create policy "Staff can update finance partner enquiries"
  on public.finance_partner_enquiries for update
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- ---------------------------------------------------------------------------
-- Broker partners
-- ---------------------------------------------------------------------------
create policy "Staff can read broker partners"
  on public.broker_partners for select
  to authenticated
  using (public.is_staff());

create policy "Staff can insert broker partners"
  on public.broker_partners for insert
  to authenticated
  with check (public.is_staff());

create policy "Staff can update broker partners"
  on public.broker_partners for update
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy "Admins can delete broker partners"
  on public.broker_partners for delete
  to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- Customer leads
-- ---------------------------------------------------------------------------
create policy "Staff can read customer leads"
  on public.customer_leads for select
  to authenticated
  using (public.is_staff());

create policy "Staff can insert customer leads"
  on public.customer_leads for insert
  to authenticated
  with check (public.is_staff());

create policy "Staff can update customer leads"
  on public.customer_leads for update
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy "Admins can delete customer leads"
  on public.customer_leads for delete
  to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- Lead activities
-- ---------------------------------------------------------------------------
create policy "Staff can read lead activities"
  on public.lead_activities for select
  to authenticated
  using (public.is_staff());

create policy "Staff can insert lead activities"
  on public.lead_activities for insert
  to authenticated
  with check (public.is_staff());

-- ---------------------------------------------------------------------------
-- Website content
-- ---------------------------------------------------------------------------
create policy "Anyone can read published content"
  on public.website_content for select
  to anon, authenticated
  using (status = 'published' or public.is_staff());

create policy "Staff can manage website content"
  on public.website_content for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- ---------------------------------------------------------------------------
-- Activity logs
-- ---------------------------------------------------------------------------
create policy "Staff can read activity logs"
  on public.activity_logs for select
  to authenticated
  using (public.is_staff());

create policy "Staff can insert activity logs"
  on public.activity_logs for insert
  to authenticated
  with check (public.is_staff());
