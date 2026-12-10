# Admin login and 3D interaction fix

## 3D model
- OrbitControls rotation is enabled again. Drag with the mouse (desktop) or a finger (touchscreen) to rotate the model.
- Zoom and pan remain disabled to keep the hero layout stable.
- The canvas uses `touch-action: none` while interacting with the model.

## Admin access
The login flow now distinguishes:
- A database permission/query error (shows the Supabase error code and message).
- A signed-in Auth user with no matching `public.admin_profiles` row.
- A profile whose role is not `admin` or `editor`.

Apply `supabase/migrations/202612110001_admin_profile_read_grant.sql` in the Supabase SQL Editor if the error is a permission denied error. This grants only SELECT on `admin_profiles` to authenticated users; the existing RLS policy still limits which rows they can read. Do not expose a service-role key in the Vite app.

If the error says no matching profile exists, add the existing Auth user's UUID to `public.admin_profiles` with role `admin` (or `editor`). Do not create a second Auth user. Confirm the UUID in Supabase Authentication > Users and use that exact UUID.

## Important
The SQL migration is included but has not been applied to the live Supabase project. No live database changes were made by this ZIP build.
