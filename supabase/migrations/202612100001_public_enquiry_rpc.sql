-- Narrow, rate-limited public enquiry submission for the Vite client.
-- No table read privileges are granted to anonymous visitors.
-- Remove the supplied initial migration's public project-document metadata read policy.
drop policy if exists docs_public_read on public.project_documents;
create policy docs_admin_read on public.project_documents
  for select to authenticated using (public.is_admin());

create or replace function public.submit_public_enquiry(
  p_customer_name text,
  p_phone text,
  p_email text,
  p_project_id uuid,
  p_enquiry_type text,
  p_message text
) returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  new_id uuid;
begin
  if p_customer_name is null or length(btrim(p_customer_name)) not between 2 and 100 then
    raise exception using errcode = '22023', message = 'Please enter a valid name.';
  end if;
  if p_phone is null or length(btrim(p_phone)) not between 7 and 20 or btrim(p_phone) !~ '^[+0-9 ()-]+$'
    or length(regexp_replace(btrim(p_phone), '[^0-9]', '', 'g')) not between 7 and 15 then
    raise exception using errcode = '22023', message = 'Please enter a valid phone number.';
  end if;
  if p_email is not null and (length(p_email) > 254 or p_email !~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$') then
    raise exception using errcode = '22023', message = 'Please enter a valid email address.';
  end if;
  if p_enquiry_type is null or p_enquiry_type not in ('general','project','site_visit') then
    raise exception using errcode = '22023', message = 'Please choose a valid enquiry subject.';
  end if;
  if p_message is null or length(btrim(p_message)) not between 10 and 2000 then
    raise exception using errcode = '22023', message = 'Please enter a message between 10 and 2000 characters.';
  end if;
  if p_project_id is not null and not exists (
    select 1 from public.projects where id = p_project_id and is_published = true
  ) then
    raise exception using errcode = '22023', message = 'Selected project is unavailable.';
  end if;

  -- Serialize submissions for one normalized phone number and limit repeats to one per minute.
  perform pg_advisory_xact_lock(hashtextextended(regexp_replace(btrim(p_phone), '[^0-9]', '', 'g'), 0));
  if exists (
    select 1 from public.enquiries
    where regexp_replace(phone, '[^0-9]', '', 'g') = regexp_replace(btrim(p_phone), '[^0-9]', '', 'g')
      and created_at > now() - interval '60 seconds'
  ) then
    raise exception using errcode = 'P0001', message = 'Please wait a minute before sending another enquiry.';
  end if;

  insert into public.enquiries(customer_name, phone, email, project_id, enquiry_type, message, status)
  values (btrim(p_customer_name), btrim(p_phone), nullif(btrim(p_email), ''), p_project_id, p_enquiry_type, btrim(p_message), 'new')
  returning id into new_id;
  return new_id;
end;
$$;

revoke all on function public.submit_public_enquiry(text,text,text,uuid,text,text) from public, anon, authenticated;
grant execute on function public.submit_public_enquiry(text,text,text,uuid,text,text) to anon, authenticated;
