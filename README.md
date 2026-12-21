# Dian Fatonah â€” Dynamic Career Portfolio

Responsive Next.js App Router portfolio with Supabase-backed public content, authentication, CRUD administration, and Storage uploads.

## Local setup

1. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `ADMIN_EMAIL` in the ignored `.env.local`. For a fresh checkout, copy `.env.example` and fill the values. Do not use a service role key in the browser.
2. Run `npm install`, then `npm run dev`.
3. In the Supabase SQL Editor, run `supabase/schema.sql`, then `supabase/seed.sql`.
4. In Supabase Auth, create the one administrator user whose email matches `ADMIN_EMAIL`. Copy that user's UUID from Auth and run the final `insert into public.admin_users...` statement at the bottom of the schema file with the actual UUID.
5. Open `/admin/login`. Public registration is not available.

The schema creates the content tables, RLS policies, and four Storage buckets. Portfolio reads require published rows. Authenticated writes require both the configured admin email and membership in `admin_users`; database RLS separately enforces the membership. `seed.sql` inserts the initial profile, education, work history, projects, certification, skills, and career-interest setting without overwriting administrator edits. No social links or personal contact details are seeded because verified URLs and contact information were not provided.

## Routes

- Public: `/`, `/about`, `/experience`, `/projects`, `/projects/[slug]`, `/certifications`, `/skills`, `/contact`
- Admin: `/admin/login`, `/admin`, and CRUD screens under `/admin/[module]`
- SEO: `/sitemap.xml`, `/robots.txt`

The site starts with Dian Fatonah's name and the provided portfolio data. The profile photo can be uploaded, replaced, or cleared from Admin → Profil; until then, the public hero shows an editorial initials placeholder.
