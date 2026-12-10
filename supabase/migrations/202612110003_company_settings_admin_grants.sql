-- Allow authenticated admin/editor accounts to read and maintain the company settings row.
-- RLS policy settings_admin_write continues to enforce public.is_admin().
grant usage on schema public to authenticated;
grant select, insert, update, delete on table public.company_settings to authenticated;
