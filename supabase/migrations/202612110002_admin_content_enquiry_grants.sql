-- Grant the signed-in admin client the SQL privileges needed by the Vite dashboard.
-- Row-level security remains the authorization boundary: public.is_admin() and
-- the existing per-table policies still decide which rows can be changed.
grant usage on schema public to authenticated;

grant select, insert, update, delete on table
  public.projects,
  public.project_images,
  public.project_amenities,
  public.project_configurations,
  public.project_documents
  to authenticated;

grant select, update, delete on table public.enquiries to authenticated;
grant select, insert, delete on table public.enquiry_notes to authenticated;
