# Imam Ariadi — Dynamic Career Portfolio

Responsive Next.js App Router portfolio with Supabase-backed public content, authentication, CRUD administration, and Storage uploads.

## Local setup

1. Copy the existing environment values from `.env` into `.env.local` (the tracked example is `.env.example`), then set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `ADMIN_EMAIL`. Do not use a service role key in the browser.
2. Run `npm install`, then `npm run dev`.
3. In the Supabase SQL Editor, run `supabase/schema.sql`.
4. In Supabase Auth, create the one administrator user whose email matches `ADMIN_EMAIL`. Copy that user's UUID from Auth and run the final `insert into public.admin_users...` statement at the bottom of the schema file with the actual UUID.
5. Open `/admin/login`. Public registration is not available.

The schema creates the content tables, RLS policies, and four Storage buckets. Portfolio reads require published rows. Authenticated writes require both the configured admin email and membership in `admin_users`; database RLS separately enforces the membership. Contact details that do not fit the profile fields can be stored in `site_settings` as JSON.

## Routes

- Public: `/`, `/about`, `/experience`, `/projects`, `/projects/[slug]`, `/certifications`, `/skills`, `/contact`
- Admin: `/admin/login`, `/admin`, and CRUD screens under `/admin/[module]`
- SEO: `/sitemap.xml`, `/robots.txt`

The site starts with the verified identity and education provided in the project prompt. Experience, projects, certifications, skills, and social links remain empty until the owner adds confirmed information.
