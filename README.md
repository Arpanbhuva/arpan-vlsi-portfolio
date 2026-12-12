# Arpan Bhuva — VLSI & Semiconductor Portfolio + Dynamic CMS

A futuristic, semiconductor-inspired personal portfolio and full-stack Content Management System (CMS) built with **React, Vite, Tailwind CSS, Framer Motion, Lucide React**, and **Supabase** (PostgreSQL, Auth, and Storage).

---

## Key Capabilities

- **Public Semiconductor Portfolio (`/`, `/projects/:slug`)**:
  - Animated Silicon Die / IC Package hero with electric cyan & violet accents and PCB circuit traces.
  - Dynamic **Home, About, Projects, Experience & Journey, Research & Engineering Lab, and Contact** sections loaded from Supabase PostgreSQL.
  - Individual project detail pages (`/projects/:slug`) with architecture diagrams, simulation waveforms, RTL screenshots, and GitHub links.
  - No CGPA, academic marks, or skill percentage bars.
- **Protected Admin Dashboard (`/admin`)**:
  - Secured via Supabase Email/Password Authentication and `public.admin_users` RLS authorization.
  - **Draft & Publish Workflow**: Save drafts, preview unpublished changes (`/?preview=1`), and publish atomically to the live site.
  - **GitHub Repository Importer**: Fetches public repositories from `https://api.github.com/users/Arpanbhuva/repos` and imports selected repos without fabricating stats.
  - **Media & Resume Uploads**: Upload thumbnails, architecture diagrams, simulation waveforms, organization logos, research PDFs, and active resume PDFs directly to Supabase Storage.
  - **Appearance & Section Control**: Customize accent colors, logo, section visibility, and homepage section order.

---

## 1. Install Dependencies

```bash
npm install
```

---

## 2. Configure Supabase

1. Create a new project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in your Supabase Dashboard and run the two migration files in order:
   - `supabase/migrations/001_initial_schema.sql` (creates tables, RLS policies, `is_admin()` helper, and `portfolio-assets` storage bucket)
   - `supabase/migrations/002_seed_arpan_data.sql` (seeds Arpan Bhuva's GitHub projects, education, and initial site configuration)

---

## 3. Configure Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Fill in your Supabase project credentials (never put a `service_role` key in frontend code):

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_GITHUB_USERNAME=Arpanbhuva
```

---

## 4. Create the First Admin Account

1. In your Supabase Dashboard, go to **Authentication → Users → Add user** and create your admin account with email and password.
2. Copy the newly created user's **UUID** (`id`).
3. Run the following SQL in the Supabase **SQL Editor** to authorize that user as an administrator:

```sql
INSERT INTO public.admin_users (user_id, email)
VALUES ('YOUR-USER-UUID-HERE', 'your-admin-email@example.com');
```

Only users listed in `public.admin_users` can log into `/admin`, modify content, upload files, or view contact messages.

---

## 5. Run Locally

```bash
npm run dev
```

- Public website: `http://localhost:5173/`
- Admin login: `http://localhost:5173/admin/login`

Run tests:

```bash
npm test
```

---

## 6. Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository in [vercel.com](https://vercel.com).
3. Add the environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_GITHUB_USERNAME`) in Vercel Project Settings.
4. Deploy. `vercel.json` is pre-configured for SPA routing (`/admin`, `/projects/:slug`).
