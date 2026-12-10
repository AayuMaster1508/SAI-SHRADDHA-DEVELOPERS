# Sai Shraddha Developers — React + Vite

This is an isolated Vite migration of the supplied Next.js site. It retains the public visual identity, logo, key routes, Supabase schema and existing migration. The source Next.js project remains preserved separately at `../sai-shraddha-developers`.

## Stack

React 19, Vite, React Router, Tailwind CSS 4, Framer Motion, Three.js/React Three Fiber/Drei (lazy-loaded abstract hero), Supabase JS, React Hook Form, Zod, Lucide React. All frontend code uses JavaScript/JSX. Supabase Row Level Security remains the authority for database/storage access; the browser never receives a service-role or Resend secret.

## Windows setup

1. Install Node.js 20.19+ (or 22.12+) and npm.
2. In this folder, run `npm.cmd install`.
3. Copy `.env.example` to `.env.local` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (the legacy anon key also works). `VITE_` values are public; never put secret keys there.
4. Apply the existing schema migration and the new enquiry function migration to the existing Supabase project (steps below).
5. Run `npm.cmd run dev`, then open the Vite URL printed in PowerShell.
6. Run `npm.cmd run build` to create `dist/`, or `npm.cmd run preview` to preview it locally.

## Routes

Public: `/`, `/about`, `/projects`, `/projects/ongoing`, `/projects/completed`, `/projects/upcoming`, `/projects/:slug`, `/gallery`, `/contact`, `/privacy-policy`, custom fallback. Admin: `/admin/login`, `/admin`, `/admin/projects`, `/admin/enquiries`, `/admin/gallery`, `/admin/settings`.

## Supabase setup and migration inventory

The database is reused; do not create a second project or reapply the initial migration to a database where it has already run.

- `supabase/migrations/202612050001_initial_schema.sql` — existing schema supplied with the Next.js source: projects, related records, enquiries, admin profiles, company settings, RLS and buckets. It is included for review and for a genuinely new database only.
- `supabase/migrations/202612100001_public_enquiry_rpc.sql` — adds a narrowly scoped `submit_public_enquiry` RPC. It validates fields, accepts only published project IDs, rate-limits repeat submissions by normalized phone number to one per minute, inserts only a new enquiry, and returns only its ID. It does not allow public enquiry reads. Review and apply this additive migration to the existing project before enabling the contact form.

Apply with the Supabase SQL Editor or Supabase CLI after linking the existing project (`supabase link`, then `supabase db push`). Review the migration plan before applying it to production. The RPC is a limited application control, not a substitute for edge/WAF abuse protection.

### Admin account and authorization

Create/retain administrator accounts through Supabase Auth. Add a matching `admin_profiles` row using the Auth user UUID and role `admin` or `editor`. The UI checks the profile for a useful experience, while every table and storage operation is also governed by database RLS. Do not grant admin roles through the public website. Test with both an administrator and a non-admin account.

### Storage

The existing migration creates `project-images` as a public-read bucket (12 MB maximum; JPEG/PNG/WebP) and `project-documents` as private (PDF, 20 MB maximum). Gallery files use `<project-uuid>/gallery/<uuid>-<safe-name>` paths. Upload and delete policies must only allow `public.is_admin()`. Public project images are displayed from the image bucket; private document URLs should be delivered as short-lived signed URLs by an authorized workflow. The current project detail page shows only document URLs already present in published rows, so do not put private signed URLs in long-lived database fields.

### Enquiries and email

Contact submissions call the SQL RPC and receive a confirmation after the database insert. They do not send email. No Resend secret or edge function was supplied/configured. Add notification delivery only in a trusted backend such as a Supabase Edge Function, with provider secrets stored as Edge Function secrets. The public form has Zod validation and a honeypot; the database RPC enforces constraints and per-phone throttling.

## Content and visual assets

The provided temporary logo is `public/images/sai-shraddha-developers-logo-temp.png`; it is used without recreation and its ratio is preserved. Replace this file with the approved final asset when available. Homepage/About architectural images are marked as editorial references, not the company's projects. Replace them with approved, licensed project images. Project names, prices, RERA details, contact numbers, credentials and statistics are never fabricated.

## Deployment to Vercel

Import the project root into Vercel, set the two public Supabase environment variables for Preview and Production, and deploy. `vercel.json` routes direct SPA requests to `index.html` and sets baseline response headers. Set `VITE_SITE_URL` in Vercel to generate the public route sitemap and robots sitemap directive. This static sitemap does not enumerate database project slugs; add a build-time export or sitemap service if project SEO URLs need enumeration. Confirm rewrites/headers in the deployed environment. Configure Supabase Auth Site URL and allowed redirect URLs for each deployed origin. Vite static hosting has no server API; privileged work must remain protected by RLS/RPC/Edge Functions. Vercel, Supabase, DNS and email providers each have independent availability.

## Security notes

- Only publishable/anon Supabase keys belong in `VITE_` variables.
- Never add a service-role key, Resend key or admin password to source, ZIP or frontend environment variables.
- Keep private data protected by RLS and private storage policies. Frontend route guards are not security controls.
- Review `is_admin()` and all RLS/storage policies in the live project. The provided code cannot verify production policies without access to that Supabase project.
- Add provider-level rate limiting, bot protection, privacy retention rules and monitoring before public launch.

## Known functional limits

Projects can be created, edited, published/unpublished and deleted; the editor includes cover uploads, amenities, configurations and JSON specifications. Public listing/search/detail routes read published project data. Enquiry records can be searched/filtered, status-updated, annotated with private notes and deleted. Gallery uploads/deletes are tied to a project; captions and display order are editable. Company identity/contact/social/footer values can be saved to `company_settings`, and the public header/footer use the configured logo URL/contact values. Project document upload/download/delete uses the private bucket and short-lived signed links for administrators. Remaining admin work includes company asset file upload and multi-file gallery upload. No live business contact data, project records or administrator account were supplied. Public footer/contact views read only verified values saved in `company_settings`.

## QA

See `MIGRATION_AND_QA_REPORT.md` for source inventory, build status and items requiring live Supabase/browser validation. No feature should be considered verified against production data until manually tested in an authorized staging environment.

## Supabase environment

This project reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from the Vite environment and initializes the browser client in `src/lib/db.js`. The supplied `.env` file is configured for the connected Sai Shraddha Supabase project. Keep `.env` out of Git; Vite exposes `VITE_` variables to browser code by design. Use only a Supabase publishable key here, never a service-role or secret key. Keep Row Level Security enabled and validate every table/storage policy in Supabase before publishing.

For Vercel, add the same two variables under Project Settings → Environment Variables, then redeploy. The local `.env` file is not uploaded to Vercel automatically.

The SQL files in `supabase/migrations/` are project schema references/migrations. Do not rerun the initial schema against an existing production database without first checking which tables, functions, and policies already exist; the existing Sai Shraddha database may already contain these objects. Apply only reviewed, missing migrations.
