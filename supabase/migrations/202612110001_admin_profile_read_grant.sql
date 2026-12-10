-- Allow signed-in users to perform the SELECT that is then restricted by
-- admin_profiles_self_read RLS to their own profile (or admins).
grant usage on schema public to authenticated;
grant select on table public.admin_profiles to authenticated;
