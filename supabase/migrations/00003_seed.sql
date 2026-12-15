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
      "eyebrow": "COPLOK — Your Growth, Our Connection.",
      "headline": "Quality Leads. Real Connections. Consistent Growth.",
      "subheadline": "COPLOK helps businesses grow through tailored lead generation, multi-channel marketing, dedicated calling, and smart qualification — so you connect with prospects ready to convert.",
      "primaryCta": "Explore Our Services",
      "secondaryCta": "Partner With Us"
    }'::jsonb,
    'published',
    now()
  ),
  (
    'home-services',
    'Home Services',
    '{
      "items": [
        {"title": "Tailored Lead Generation", "description": "We generate leads based on your specific business requirements, target audience, and ideal customer profile. Whether you need a high volume of enquiries or highly targeted prospects, we build a strategy around your goals.", "icon": "target"},
        {"title": "Multi-Channel Marketing", "description": "We use multiple acquisition channels, including digital marketing, online campaigns, targeted outreach, and other lead generation strategies to connect your business with potential customers.", "icon": "megaphone"},
        {"title": "Dedicated Calling Team", "description": "Our experienced calling team personally connects with potential customers, understands their needs, gathers relevant information, and ensures every enquiry receives the right attention.", "icon": "support"},
        {"title": "Smart Lead Qualification", "description": "We don’t just generate leads; we focus on quality. Every prospect is assessed against your requirements — needs, interest, suitability, and conversion potential — before being passed on to your business.", "icon": "qualify"},
        {"title": "Conversion-Focused Approach", "description": "We go beyond contact details. We connect you with genuine prospects who have strong potential to become customers, helping you improve conversions and grow consistently.", "icon": "convert"}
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
