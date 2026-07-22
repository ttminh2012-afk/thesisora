# Thesisora — Phase 1 MVP

Academic Research Intelligence Platform. Next.js 15 (App Router) + TypeScript + Tailwind CSS +
Prisma/PostgreSQL + NextAuth.

## What's implemented (Phase 1)

- Public website (landing, features, pricing, solutions, about, contact, legal pages)
- Auth: email/password with verification, forgot/reset password, optional Google OAuth
- Onboarding wizard (profile → research level → discipline → first project → preferences)
- Literature Intelligence: unified search across **Crossref** and **OpenAlex**
- Open Access Intelligence: DOI → **Unpaywall** lookup, OA status badges, PDF validation
- Personal Library: save/tag documents, reading status, BibTeX/RIS export
- Deep Reading workspace: 3-column reader, embeds the legitimate OA PDF, notes & highlights
- Research Project workspace: overview, stage tracking, Literature Matrix
- Dashboard with live counts, public statistics API, SSE live activity feed
- Admin Core: user list, role management, audit log

Everything else in the original 40-section architecture (Stata/R/Python execution sandbox,
journal intelligence, institution workspace, billing, full i18n routing, etc.) is **not built** —
it's scoped for Phase 2/3/4 per the roadmap this MVP follows.

## Prerequisites

- Node.js 20+
- PostgreSQL 14+ (local, or a hosted instance — Neon, Supabase, Vercel Postgres, etc.)

## Local setup

```bash
npm install
cp .env.example .env
# edit .env — at minimum set DATABASE_URL and NEXTAUTH_SECRET (openssl rand -base64 32)
npm run db:push
npm run dev
```

Visit `http://localhost:3000`.

### Creating the first admin

Register a normal account through the UI, then promote it:

```bash
ADMIN_EMAIL="you@example.com" npm run db:seed
```

This sets that user's role to `SUPER_ADMIN`, unlocking `/admin`. Sign out and back in (or wait
for the session JWT to refresh) to see the new role take effect.

### Email delivery

Without `EMAIL_SERVER_*` configured, verification/reset emails are logged to the server console
instead of sent — fine for local development. For production, point `EMAIL_SERVER_*` at a real
SMTP provider (e.g. Resend, Postmark, SES).

## Environment variables

See `.env.example` for the full list. Notable ones:

| Variable | Required | Notes |
|---|---|---|
| `DATABASE_URL` | yes | PostgreSQL connection string |
| `NEXTAUTH_URL` | yes | Public URL of the deployment |
| `NEXTAUTH_SECRET` | yes | `openssl rand -base64 32` |
| `UNPAYWALL_EMAIL` | yes | Unpaywall's API requires a contact email per request |
| `EMAIL_SERVER_*`, `EMAIL_FROM` | recommended | SMTP for verification/reset emails |
| `GOOGLE_CLIENT_ID/SECRET` + `NEXT_PUBLIC_GOOGLE_SIGNIN_ENABLED` | optional | Google sign-in |
| `ANTHROPIC_API_KEY` | optional | reserved for a future Basic AI Summary feature (not wired up yet) |

## Deploying to app.thesisora.com on Vercel

**Important:** `thesisora.com` (the apex domain) already runs a separate, existing site on Google
Cloud — a different staging build, not this codebase. That deployment is **not touched** by any
of the steps below. This MVP is deployed to the **`app.thesisora.com` subdomain** instead, so both
can run side by side without conflict.

1. **Create an empty GitHub repo** (no README/license) and push this code to it:
   ```bash
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
2. **Provision a production PostgreSQL database** (Neon, Supabase, or Vercel Postgres all work
   well with Prisma). Copy its connection string.
3. **Create a Vercel account** (if you don't have one) and **import the project** (vercel.com →
   Add New → Project → select the repo). Framework preset is auto-detected as Next.js; no build
   command changes needed (`npm run build` already runs `prisma generate` first).
4. **Set environment variables** in the Vercel project settings (Production + Preview):
   - `DATABASE_URL` → your production Postgres connection string
   - `NEXTAUTH_URL` → `https://app.thesisora.com`
   - `NEXTAUTH_SECRET` → a freshly generated secret (different from local dev)
   - `NEXT_PUBLIC_APP_URL` → `https://app.thesisora.com`
   - `UNPAYWALL_EMAIL` → a real contact address (Unpaywall may block generic/invalid ones)
   - `EMAIL_SERVER_HOST/PORT/USER/PASSWORD`, `EMAIL_FROM` → your production SMTP provider
   - Optionally `GOOGLE_CLIENT_ID/SECRET`, `NEXT_PUBLIC_GOOGLE_SIGNIN_ENABLED=true`
5. **Schema sync is automatic.** The `build` script runs `prisma db push` before `next build`, so
   every Vercel deployment syncs the schema against whatever `DATABASE_URL` is set for that
   environment — no manual step needed once the database is connected.
   (Switch to `prisma migrate deploy` with tracked migrations once you're past the prototyping
   stage — `db push` on every build is fine for getting Phase 1 live, but isn't how you'd want to
   manage schema changes long-term.)
6. **Deploy.** Vercel builds and deploys automatically on push to `main`.
7. **Add the subdomain in Vercel**: Project → Settings → Domains → add `app.thesisora.com`.
   Vercel will show a **CNAME record** to create (typically `app` → `cname.vercel-dns.com`, but
   use the exact value Vercel displays — it can vary).
8. **Add that CNAME record at Matbao** (where `thesisora.com`'s DNS is managed): log into the
   Matbao control panel → DNS management for `thesisora.com` → add a new **CNAME** record:
   - Host/Name: `app`
   - Value/Target: exactly what Vercel showed in step 7
   - Do **not** touch the existing records for the apex (`@`) or `www` — those keep serving the
     current Google Cloud site untouched.
9. Wait for DNS propagation (usually minutes, occasionally longer), then Vercel will show the
   domain as "Valid" and auto-issue an SSL certificate.
10. **Promote your admin account** on production the same way as local: register through
    `https://app.thesisora.com`, then run the seed script with `DATABASE_URL` pointed at
    production and `ADMIN_EMAIL` set.

### Post-launch hardening (before calling this "commercial-ready")

The doc this MVP is based on lists these as required before commercial launch — they are **not**
included in this Phase 1 build and should be addressed before relying on this for real users'
data:

- Security review, rate limiting on public API routes (search/open-access/contact are currently
  unauthenticated and uncapped)
- Backups and monitoring for the production database
- Real legal review of `/privacy`, `/terms`, `/cookies` (currently marked as drafts in the UI)
- Usage limits / billing enforcement (the pricing page is informational only — no plan gating
  exists yet)
- Audit logging coverage beyond user role changes

## Project structure

```
prisma/schema.prisma       Data model (Identity, Projects, Literature, Activity, Admin)
src/lib/                   Prisma client, auth config, email, literature API clients (Crossref/
                            OpenAlex/Unpaywall), utils
src/app/                   Next.js App Router pages
  (public pages)           /, /features, /pricing, /solutions/[segment], /about, /contact, ...
  /sign-in, /sign-up, ...  Auth pages
  /onboarding/*            5-step onboarding wizard
  /app/*                   Authenticated workspace (dashboard, search, library, projects, reader,
                            settings)
  /admin/*                 Admin console
  /api/*                   Route handlers backing all of the above
```

## Known limitations

- PDF embedding uses a plain `<iframe>` pointed at the Unpaywall-resolved OA URL. Some publishers
  block iframe embedding (`X-Frame-Options`); in that case the reader shows a fallback link to the
  publisher page instead of a blank frame.
- The "Basic AI Summary" feature mentioned in the original spec is not implemented — no AI
  provider is called anywhere in this codebase yet.
- No automated test suite yet (`npm run typecheck` and a production `npm run build` are the
  current correctness gates).
