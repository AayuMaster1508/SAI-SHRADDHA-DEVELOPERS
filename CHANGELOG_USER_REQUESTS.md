# Update notes

- Footer navigation now scrolls to the top when navigating to Explore projects, Our approach, Get in touch, Privacy policy, or Admin. Route changes also restore the page to the top; hash links still scroll to their target.
- Added a clear gold underline animation to the Projects, About, Gallery, and Contact desktop navigation links on hover, keyboard focus, and active route.
- Configured the Vite Supabase client using the provided project URL and publishable key in the local `.env` file. The client was already used by public project, gallery, company-settings, enquiry, and admin modules; this update supplies the environment configuration. Database connectivity and RLS policies still require a live test against the user's Supabase project.
- Replaced the abstract stacked-block 3D sculpture with a stylized three-tower residential development featuring floor-by-floor balconies, windows, a glass core, rooftop crown, podium, and landscaping.

## Verification limits

- Source ZIP structure and edited files were checked.
- A production build was not run because this workspace does not contain `node_modules` and package registry access was unavailable. Run `npm.cmd install` and `npm.cmd run build` locally.
- Supabase was not contacted and no remote SQL migrations or schema changes were applied. This avoids overwriting or duplicating existing production tables and policies.

## Admin projects and enquiries (2026-12-11)
- Fixed the undefined new-project form model used by `/admin/projects/new`.
- Improved project-save diagnostics for database and related-data failures.
- Hardened enquiry status updates and deletion with affected-row checks and actionable Supabase error messages.
- Added `supabase/migrations/202612110002_admin_content_enquiry_grants.sql`; apply it to the existing Supabase project before testing admin project/enquiry actions.

## Gallery and project document presentation refinements
- Added the associated published project name beneath each public gallery image; the name links to that project's detail page.
- Changed gallery and project-detail image presentation to `object-fit: contain` so full source images remain visible instead of being cropped.
- Added clear vertical spacing between project-detail gallery imagery and the enquiry call-to-action.
- Reworked private document rows into separated name and action groups with responsive spacing.
