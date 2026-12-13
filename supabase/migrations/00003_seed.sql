-- Seed roles and default published website content
-- Safe to re-run (upserts by unique keys)

insert into public.roles (name, description, permissions)
values
  (
    'admin',
    'Full administrative access',
    '["leads:read","leads:write","partners:read","partners:write","enquiries:read","enquiries:write","content:write","users:manage","logs:read"]'::jsonb
  ),
  (
    'manager',
    'Manage leads, partners, and enquiries',
    '["leads:read","leads:write","partners:read","partners:write","enquiries:read","enquiries:write","content:write","logs:read"]'::jsonb
  ),
  (
    'agent',
    'Work leads and enquiries',
    '["leads:read","leads:write","partners:read","enquiries:read","enquiries:write"]'::jsonb
  ),
  (
    'viewer',
    'Read-only access',
    '["leads:read","partners:read","enquiries:read"]'::jsonb
  )
on conflict (name) do update
set
  description = excluded.description,
  permissions = excluded.permissions,
  updated_at = now();

insert into public.website_content (slug, title, content, status, published_at)
values
  (
    'home-hero',
    'Home Hero',
    '{
      "eyebrow": "Finance partner network",
      "headline": "Connect customers with the right finance partners",
      "subheadline": "NETPET helps brokers and lenders convert qualified leads with a trusted partner network.",
      "primaryCta": "Become a partner",
      "secondaryCta": "Contact us"
    }'::jsonb,
    'published',
    now()
  ),
  (
    'home-services',
    'Home Services',
    '{
      "items": [
        {"title": "Lead orchestration", "description": "Capture, qualify, and route customer demand to the right partner."},
        {"title": "Partner network", "description": "Onboard brokers and lenders with clear compliance-ready workflows."},
        {"title": "Dedicated support", "description": "Work with our team to keep every enquiry moving from first contact to close."}
      ]
    }'::jsonb,
    'published',
    now()
  )
on conflict (slug) do update
set
  title = excluded.title,
  content = excluded.content,
  status = excluded.status,
  published_at = coalesce(public.website_content.published_at, excluded.published_at),
  updated_at = now();
