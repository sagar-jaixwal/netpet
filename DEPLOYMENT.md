# NETPET Deployment Guide

NETPET is a full-stack Next.js App Router application designed for **Vercel + Supabase**. No EC2, VPS, Docker host, Nginx, PM2, or Express server is required for normal website operations.

## Architecture

| Layer | Technology |
| --- | --- |
| Frontend / Full-stack | Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui |
| Hosting | Vercel |
| APIs | Next.js serverless Route Handlers + Server Actions |
| Database / Auth / Storage | Supabase PostgreSQL, Auth, Storage |
| Email | Resend |
| Validation | Zod |
| Forms | React Hook Form |

Business logic lives in `src/services/*` and is called from Route Handlers under `src/app/api/*`. Privileged database writes use a server-only Supabase service-role client (`src/lib/supabase/admin.ts`).

---

## 1. Create a GitHub repository

1. Create a new GitHub repository (private recommended).
2. Push this project:

```bash
git remote add origin git@github.com:YOUR_ORG/netpet.git
git branch -M main
git push -u origin main
```

---

## 2. Create a Supabase project

1. Go to [https://supabase.com](https://supabase.com) and create a project.
2. Open **Project Settings → API** and copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` `public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (**server only**)
3. Open the SQL Editor and run the migrations in order:
   1. `supabase/migrations/00001_initial_schema.sql`
   2. `supabase/migrations/00002_rls_policies.sql`
   3. `supabase/migrations/00003_seed.sql`

Alternatively, with the Supabase CLI:

```bash
npx supabase db push
```

### Create the first admin user

1. In Supabase Auth, create a user (email + password).
2. In SQL Editor, promote the user:

```sql
update public.profiles
set role_id = (select id from public.roles where name = 'admin')
where email = 'you@example.com';
```

Never assign admin roles from frontend code. Roles are resolved from `profiles` + `roles` on the server.

### Auth URL configuration

In Supabase Auth → URL Configuration:

- Site URL: your production domain (e.g. `https://netpet.example.com`)
- Redirect URLs include:
  - `http://localhost:3000/api/auth/callback`
  - `https://YOUR_VERCEL_DOMAIN/api/auth/callback`
  - `https://YOUR_CUSTOM_DOMAIN/api/auth/callback`

---

## 3. Create a Resend account (email)

1. Create an API key at [https://resend.com](https://resend.com).
2. Set `RESEND_API_KEY`.
3. Set `CONTACT_EMAIL` to the inbox that should receive enquiry notifications.
4. Optionally set `RESEND_FROM_EMAIL` once your sending domain is verified.

If Resend is not configured, public form submissions still persist to Supabase; email delivery is skipped with a server log.

---

## 4. Connect the project to Vercel

1. Import the GitHub repository in the Vercel dashboard.
2. Framework preset: **Next.js**.
3. Root directory: repository root.
4. Install / build commands: defaults (`npm install`, `next build`).
5. Set Node.js to **22.x** (recommended; required by current `@supabase/*` packages).

### Environment variables to add in Vercel

Add these for **Production**, **Preview**, and **Development** as appropriate:

| Variable | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Server only — never expose to client |
| `NEXT_PUBLIC_SITE_URL` | Yes (prod) | Canonical site URL, e.g. `https://netpet.example.com` |
| `RESEND_API_KEY` | Recommended | Transactional email |
| `CONTACT_EMAIL` | Recommended | Notification inbox |
| `RESEND_FROM_EMAIL` | Optional | Verified sender identity |

Do **not** commit real secrets. Use `.env.example` locally as a template and `.env.local` for values.

---

## 5. Local development

```bash
cp .env.example .env.local
# fill in values
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful routes:

- `/` — marketing home
- `/contact` — public contact form → `POST /api/contact`
- `/finance-partners` — partner application → `POST /api/finance-partners`
- `/login` — staff authentication
- `/admin` — protected admin dashboard

---

## 6. Production deployment

1. Push to `main` (or your production branch).
2. Vercel builds and deploys automatically.
3. Preview deployments are created for pull requests.
4. Confirm:
   - Public pages load
   - Contact form returns `201`
   - Finance partner form returns `201`
   - Admin login works
   - Admin tables paginate

### Custom domain

1. In Vercel → Project → Domains, add your domain.
2. Update DNS as instructed.
3. Set `NEXT_PUBLIC_SITE_URL` to the custom domain.
4. Update Supabase Auth Site URL / Redirect URLs to match.

---

## 7. Security checklist

- [ ] RLS enabled on all sensitive tables (migration `00002`)
- [ ] Service role key only in server env vars
- [ ] Admin routes protected with `requireStaff()` (server-side role check)
- [ ] Public APIs validated with Zod
- [ ] Rate limiting + honeypot on public forms
- [ ] No localhost URLs hardcoded for production
- [ ] No permanent background processes or local filesystem persistence

---

## 8. Future scale (supported by this architecture)

Without changing the hosting model, you can later add:

- Advanced CRM modules in `src/services`
- Broker partner portal routes
- Additional roles / permissions in `roles.permissions`
- AI lead qualification workers via managed queues (e.g. Vercel Workflows / Inngest)
- Multi-country content and partner segmentation
- Payment providers through serverless Route Handlers
- Analytics integrations

Keep UI components thin; put business rules in services.
