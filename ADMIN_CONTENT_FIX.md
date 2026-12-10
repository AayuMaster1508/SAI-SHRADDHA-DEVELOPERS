# Admin project and enquiry fixes

## What changed

- Added the missing `blankProject` form model used by `/admin/projects/new`. The old route referenced an undefined variable, which stopped the Add Project form from opening.
- Kept the existing project editor and Supabase insert/update flow. Project-save failures now show the actual Supabase error code/message; related-table or image failures are reported separately.
- Enquiry status updates now verify that a row was actually updated, refresh the list only after a successful operation, and preserve the selected enquiry state.
- Enquiry deletion now verifies that a row was actually deleted, reports the underlying database error, and relies on the existing `ON DELETE CASCADE` relationship to remove internal notes.
- Added explicit authenticated SQL grants for the admin CRUD operations. Existing Row Level Security policies remain in force and continue to restrict changes to `admin` / `editor` users.

## Required Supabase step

Apply `supabase/migrations/202612110002_admin_content_enquiry_grants.sql` to the existing Supabase project before testing the dashboard. You can paste its contents into Supabase Dashboard → SQL Editor and run it. It does not recreate tables or delete data.

The migration grants authenticated users the table-level privileges needed for the admin UI, while the existing RLS policies continue to enforce `public.is_admin()` for protected rows.

## Test checklist

1. Sign in as an existing user whose `admin_profiles.role` is `admin` or `editor`.
2. Open `/admin/projects`, choose **New project**, and confirm the form opens.
3. Create a draft project using verified company information; confirm it appears in the project list.
4. Edit the project, update its status/publishing flag, and save.
5. Open `/admin/enquiries`, change an enquiry status, reload the page, and confirm the status persisted.
6. Delete a test enquiry and confirm it disappears from the list.

Do not enter invented project claims or publish a project until its information and images are verified by the company.
