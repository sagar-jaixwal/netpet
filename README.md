# NETPET

Serverless-first finance partner platform built with **Next.js (App Router)**, **Vercel**, and **Supabase**.

No separately managed Express/EC2/Docker backend is required for normal website operations.

## Stack

- Next.js App Router + React + TypeScript
- Tailwind CSS + shadcn/ui + Framer Motion + Lucide
- Supabase PostgreSQL, Auth, Storage
- Serverless Route Handlers & Server Actions
- Zod + React Hook Form
- Resend email notifications

## Quick start

```bash
cp .env.example .env.local
npm install
npm run dev
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Supabase migrations, Vercel env vars, admin bootstrap, and production steps.

## Project structure

```
src/app/api/          Serverless Route Handlers
src/services/         Business logic (server-only)
src/lib/supabase/     Browser / server / admin clients
src/lib/validations/  Zod schemas
supabase/migrations/  Versioned SQL + RLS
```

## Key routes

| Route | Purpose |
| --- | --- |
| `/api/contact` | Public contact submissions |
| `/api/finance-partners` | Partner applications |
| `/api/admin/leads` | Protected lead APIs |
| `/api/admin/partners` | Protected partner APIs |
| `/admin` | Staff dashboard |
