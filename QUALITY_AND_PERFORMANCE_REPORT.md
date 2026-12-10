# Quality and Performance Report

This report applies to the React 19 + Vite project in this folder. The prior Next.js quality report was replaced to avoid carrying forward results that do not apply to this build. See `MIGRATION_AND_QA_REPORT.md` for the source migration inventory and required live-environment validation.

## Verified locally (2026-12-10)

- `npm.cmd install`: passed and generated the Vite lockfile. npm reported no known vulnerabilities during install.
- `npm.cmd run build`: passed using Vite 7.3.8; 2,790 modules transformed.
- `npm.cmd audit`: passed, 0 reported vulnerabilities.
- `npm.cmd audit --omit=dev`: passed, 0 production dependency vulnerabilities.
- Build output: 47.53 kB CSS (10.79 kB gzip); application entry 26.72 kB (8.44 kB gzip); admin route 23.05 kB (6.71 kB gzip). These are artifact sizes, not real-user performance scores.
- Main shared chunks include React 221.88 kB, Supabase 228.59 kB, motion 126.68 kB, validation 128.21 kB, and router 38.75 kB before gzip. The abstract Three.js scene and related vendor code are dynamically requested only on capable desktop devices. Its largest vendor chunk is 766.83 kB (196.79 kB gzip); measure its user impact before release.
- Vite emitted warnings about removable comment annotations in Zod and the Three.js chunk exceeding 500 kB. Build succeeded. The 3D import is lazy; the Three vendor chunk is not part of the initial route entry, but browser network performance was not measured.

## Reliability, accessibility, and security changes

- Added a React rendering error boundary and explicit page/data empty, loading and error states.
- Added a reduced-motion mode and a low-power/mobile guard for the optional 3D hero. The Canvas uses demand rendering, a static fallback, and a local error boundary.
- Used React Hook Form/Zod client validation and a database RPC for public enquiries. The RPC validates input, accepts only published project IDs, throttles repeat submissions for the same normalized phone number to one per minute, and returns only a new record ID.
- The additional SQL migration also removes anonymous reads of project-document metadata and restricts it to administrators. Apply and inspect this migration on the existing Supabase database before relying on the behavior.
- Admin UI queries use the publishable key and rely on database RLS for authorization. No service-role or Resend key is bundled.
- Vercel rewrite/response headers and optional static sitemap generation are supplied. `VITE_SITE_URL` must be configured with the verified production origin. The sitemap covers fixed public paths only and omits live project slugs.

## Not measured / still required

- The dev server could not bind to localhost in this execution environment (`listen EACCES`), so no live browser workflow, direct route, mobile viewport, keyboard, screen-reader or console test was completed.
- There are no Supabase project credentials, so live authentication, RLS, database RPC, enquiry insertion, private document policy and Storage upload/delete were not tested.
- Lighthouse, Core Web Vitals, image network sizes and runtime 3D smoothness were not measured. Do not infer scores from a successful build.
- A complete WCAG 2.2 AA evaluation has not been performed. Review with keyboard, screen reader, contrast checker and representative devices.
- No monitoring, backups, uptime SLA/history, email delivery or edge rate-limit service is configured. Vercel, Supabase, DNS and external email services have independent availability responsibilities.
- Company asset file upload and multi-file gallery upload remain before calling every requested admin feature complete; see README known limits.

## Deployment follow-up

Set the public Supabase URL/key and verified site origin in Vercel; configure Supabase Auth allowed origins; apply and review the additive SQL migration in staging; test with anonymous, non-admin, editor and admin accounts; confirm private bucket policies and signed document access; replace editorial photos with approved assets; and complete browser/performance/accessibility measurements on the deployed site.
