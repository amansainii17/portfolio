# Aman Saini — Portfolio

React + Vite + Tailwind CSS + Supabase, deployed on Vercel.

**Features:** pastel-gradient hero, stats, about/education, skills, internships timeline, projects, certificates (PDF preview + download + category filter), resume download, contact form (saved to Supabase), and a secure admin dashboard at `/admin` to manage projects, certificates, messages and the resume PDF.

All content was taken from your resume. If Supabase isn't configured the site still works using the built-in resume data (the contact form falls back to `mailto:`).

---

## 1. Run locally

```bash
npm install
cp .env.example .env      # then fill in the two Supabase values (step 2)
npm run dev
```

## 2. Set up Supabase (free tier is fine)

1. Create a project at <https://supabase.com>.
2. **SQL Editor → New query** → paste the whole of [`supabase/schema.sql`](supabase/schema.sql) → **Run**.
   This creates the tables, Row Level Security policies, the `portfolio` storage bucket, and seeds your projects & certificates from the resume.
3. **Project Settings → API** → copy the **Project URL** and **anon public key** into `.env`.
4. **Authentication → Users → Add user** → create *your* admin account (email + strong password, tick “Auto confirm”).
5. **Authentication → Sign In / Providers → Email** → turn **off “Allow new users to sign up”**.
6. Back in the SQL Editor, run once (use your email) to grant admin rights:

   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'aman.saini17072003@gmail.com';
   ```

## 3. Add your photo (optional)

Drop a square-ish portrait at `public/profile.jpg`. Without it, a gradient “AS” monogram is shown.

## 4. Deploy to Vercel

1. Push this folder to a GitHub repo.
2. <https://vercel.com/new> → import the repo (Framework preset: **Vite** — auto-detected).
3. **Settings → Environment Variables** → add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Deploy. `vercel.json` already handles `/admin` routing, security headers and caching.
5. In Supabase **Authentication → URL Configuration**, set *Site URL* to your Vercel domain.

## 5. Using the admin dashboard

Visit `https://your-site/admin` (there's also a small “Admin” link in the footer) and sign in.

| Tab | What you can do |
| --- | --- |
| Projects | Add / edit / delete, upload a cover image, mark featured, set order |
| Certificates | Add / edit / delete, **upload the certificate PDF** (shown with Preview + Download on the site) |
| Messages | Read contact-form messages, mark read/unread, reply, delete |
| Resume | Upload a new resume PDF — all “Download resume” buttons update instantly |

The seeded certificates show “PDF not uploaded yet” until you attach a PDF to each in the dashboard.

## Security model

- Public visitors can only **read** projects/certificates/settings and **insert** contact messages (validated by DB constraints; honeypot + client throttle against spam).
- All writes, message reads and file uploads require a signed-in user **who is listed in `public.admins`** — enforced by Row Level Security in Postgres, not just by the UI.
- The `anon` key in the browser is safe to expose *because* RLS is enabled on every table. Never put the `service_role` key in the frontend.
- Uploads are limited to PDF/PNG/JPG/WebP, 10 MB, enforced by the bucket itself.
- Links from the database are only rendered if they are `http(s)` URLs.

## Project structure

```
src/
  components/      Navbar, Hero, Stats, About, Skills, Experience, Projects,
                   Certificates, Contact, Footer
    admin/         Login + managers for projects / certificates / messages / resume
    ui/            Reveal (scroll animation), Modal, SectionHeading, Logo
  data/resume.js   Content from your resume (also the offline fallback)
  hooks/           useData (Supabase fetching), useAdminAuth
  lib/             supabase client, storage helpers
  pages/           Home, Admin
supabase/schema.sql   Tables, RLS, storage, seed data
```

To change text (skills, internships, education, contact info) edit `src/data/resume.js`.
