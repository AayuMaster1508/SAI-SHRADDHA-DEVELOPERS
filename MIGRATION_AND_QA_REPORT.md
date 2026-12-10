# Migration and QA Report

Date: 2026-12-10

## Source inventory and migration map

The reference source was the enhanced Next.js 15 project at `../sai-shraddha-developers`. It contains App Router pages for home, about, project listing/status/detail, gallery, contact, privacy, sitemap, custom 404, and admin shells; reusable navigation, motion, image fallback, project, enquiry and admin components; one initial Supabase schema migration; and server API routes for project creation, enquiry handling, and health. The temporary logo was copied byte-for-byte.

| Existing capability | Vite implementation |
| --- | --- |
| App Router public pages | React Router routes in `src/App.jsx` |
| Next navigation/image components | React Router links and standard lazy responsive images with fallbacks |
| Framer Motion public reveals | Motion variants, viewport reveals, reduced-motion CSS |
| Server project listing/detail queries | Supabase JS browser queries constrained by existing public RLS |
| Next enquiry API/service role | Restricted PostgreSQL RPC migration; no service-role key in browser |
| Admin API token checks | Supabase Auth session plus role-aware UI; table/storage RLS remains mandatory authorization |
| Existing database schema | Preserved as supplied, plus additive public-enquiry RPC only |
| Next static deployment headers/image optimization | Vite static output, Vercel SPA rewrite and baseline headers; image optimization is browser/CDN dependent |

No schema tables or existing RLS policies were replaced. No actual Supabase instance was available to inspect its applied migration history, indexes, policies, functions, buckets or records. The initial migration in this source package is the supplied local migration, not proof of production database state.

## Implemented in the Vite package

- React 19/Vite/React Router/Tailwind 4 JavaScript app shell with the existing routes and visual identity.
- Temporary logo integration, responsive navigation, public project status filters/search/detail, gallery lightbox keyboard controls, contact validation, and empty/error/loading states.
- Admin sign-in, role-gated UI, live dashboard counts, project create/edit/delete/publish, enquiry search/filter/status/private notes/delete, per-project gallery upload/delete, and company settings form. Database/storage RLS protects each operation independently of the route UI.
- Additive SQL RPC for public enquiries with size/format validation, published-project check and a per-phone 60-second repeat limit. The function only inserts and returns an opaque ID.
- Vercel SPA rewrite and baseline headers. No service-role credential, fake project, fake company contact, fake statistic, or fake customer record was added.
- Installation/deployment guidance and known incomplete admin workflows documented in README.

## Verification status

- `npm.cmd install`: passed; generated `package-lock.json`. npm reported zero known vulnerabilities during install.
- `npm.cmd run build`: passed with Vite 7.3.8; 2,789 modules transformed.
- Build output: CSS 47.10 kB (10.70 kB gzip); initial application entry 25.87 kB (8.17 kB gzip); admin route chunk 22.91 kB (6.69 kB gzip). Shared React, Supabase, motion, validation and router chunks are separately generated. These are artifact sizes, not performance scores.
- Optional Three.js vendor chunk: 766.83 kB (196.79 kB gzip), dynamically loaded for capable desktop hero users only; it remains the largest build chunk and should be measured on the deployed site.
- `npm.cmd audit`: passed, 0 vulnerabilities reported.
- `npm.cmd audit --omit=dev`: passed, 0 production vulnerabilities reported.
- Vite dev server/browser smoke test: blocked by environment socket policy (`listen EACCES` on `127.0.0.1:5173`).
- Supabase connectivity/auth/authorization/storage/RPC: not tested; no project credentials or live test instance provided. Apply/review the additive migration before expecting enquiry submission or private document policy changes.
- Browser route, mobile, keyboard and screen-reader testing: not completed because a local browser session was unavailable.
- Lighthouse/Core Web Vitals: not measured. No performance score is claimed.
- Sitemap build plugin skipped generation because no verified `VITE_SITE_URL` was configured. Set that variable in deployment; the generated static map covers fixed public routes only, not live project slugs.

## Important remaining work

1. Install dependencies and run a clean production build; resolve all compilation errors.
2. Apply the additive RPC migration to a staging copy of the existing Supabase database and confirm grants, validation and rate-limit behavior.
3. Review the live RLS and Storage policies with anonymous, non-admin, editor and admin accounts. A frontend role check alone is insufficient.
4. Finish nested project data CRUD (amenities, configurations, specifications, document uploads/signed URLs), gallery ordering and captions, logo file management, and dynamic rendering of verified company settings before claiming the admin meets every item in the specification.
5. Add secure transactional email in an Edge Function if needed; configure secrets outside frontend source.
6. Test browser history/direct URLs and Vercel rewrite, mobile/responsive behavior, reduced motion, keyboard/screen-reader paths, accessibility contrast, storage upload limits, enquiry abuse controls and deployment headers.
7. Replace editorial reference imagery with approved company photography and enter verified business data.

## Security and deployment boundaries

The Vite client contains only the publishable key and cannot perform service-role operations. Admin CRUD succeeds only if the supplied RLS policies are correctly installed. The SQL RPC is SECURITY DEFINER with a fixed search path and narrowly validated inputs; it should still be reviewed by the database owner before production use. Browser/static build does not provide server error logging or a server health endpoint. Availability, backups, recovery, monitoring, DNS and provider SLA remain responsibilities of Vercel/Supabase and configured external services.
