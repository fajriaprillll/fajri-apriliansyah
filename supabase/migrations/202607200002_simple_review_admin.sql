alter table public.review_invites alter column client_email drop not null;

create table public.review_admins (
  email text primary key,
  created_at timestamptz not null default now()
);

alter table public.review_admins enable row level security;

insert into public.review_admins (email) values ('fajriapril78@gmail.com')
on conflict (email) do nothing;

create or replace function public.is_review_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.review_admins
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

create or replace function public.submit_project_review(
  p_token text,
  p_client_name text,
  p_client_role text,
  p_client_company text,
  p_rating smallint,
  p_testimonial text,
  p_public_consent boolean
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  current_invite public.review_invites;
  new_review_id uuid;
begin
  select * into current_invite
  from public.review_invites
  where token_hash = encode(extensions.digest(p_token, 'sha256'), 'hex')
  for update;

  if not found or current_invite.used_at is not null or current_invite.expires_at <= now() then
    raise exception 'Invalid or expired review invitation';
  end if;

  insert into public.reviews (invite_id, project_id, client_name, client_role, client_company, rating, testimonial, public_consent)
  values (current_invite.id, current_invite.project_id, trim(p_client_name), nullif(trim(p_client_role), ''), nullif(trim(p_client_company), ''), p_rating, trim(p_testimonial), p_public_consent)
  returning id into new_review_id;

  update public.review_invites set used_at = now() where id = current_invite.id;
  return new_review_id;
end;
$$;

create or replace function public.admin_create_review_invite(p_project_id text)
returns table (token text, expires_at timestamptz)
language plpgsql
security definer
set search_path = public
as $$
declare
  raw_token text := encode(extensions.gen_random_bytes(32), 'hex');
  invite_expires_at timestamptz := now() + interval '14 days';
begin
  if not public.is_review_admin() then raise exception 'Unauthorized'; end if;
  if not exists (select 1 from public.projects where id = p_project_id) then raise exception 'Project not found'; end if;

  insert into public.review_invites (project_id, client_email, token_hash, expires_at)
  values (p_project_id, null, encode(extensions.digest(raw_token, 'sha256'), 'hex'), invite_expires_at);

  return query select raw_token, invite_expires_at;
end;
$$;

create or replace function public.admin_list_reviews()
returns table (id uuid, project_title text, client_name text, client_role text, client_company text, rating smallint, testimonial text, public_consent boolean, status public.review_status, created_at timestamptz)
language sql
security definer
set search_path = public
as $$
  select r.id, p.title, r.client_name, r.client_role, r.client_company, r.rating, r.testimonial, r.public_consent, r.status, r.created_at
  from public.reviews r join public.projects p on p.id = r.project_id
  where public.is_review_admin()
  order by r.created_at desc;
$$;

create or replace function public.admin_list_review_invites()
returns table (id uuid, project_title text, token_hash text, expires_at timestamptz, used_at timestamptz, created_at timestamptz)
language sql
security definer
set search_path = public
as $$
  select i.id, p.title, i.token_hash, i.expires_at, i.used_at, i.created_at
  from public.review_invites i join public.projects p on p.id = i.project_id
  where public.is_review_admin()
  order by i.created_at desc;
$$;

create or replace function public.admin_update_review_status(p_review_id uuid, p_status public.review_status)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_review_admin() then raise exception 'Unauthorized'; end if;
  update public.reviews
  set status = p_status, published_at = case when p_status = 'approved' then now() else null end
  where id = p_review_id;
end;
$$;

create or replace function public.admin_delete_review(p_review_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_review_admin() then raise exception 'Unauthorized'; end if;
  delete from public.reviews where id = p_review_id;
end;
$$;

create or replace function public.admin_revoke_review_invite(p_token_hash text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_review_admin() then raise exception 'Unauthorized'; end if;
  delete from public.review_invites where token_hash = p_token_hash and used_at is null;
end;
$$;

grant execute on function public.is_review_admin() to authenticated;
grant execute on function public.submit_project_review(text, text, text, text, smallint, text, boolean) to anon, authenticated;
grant execute on function public.admin_create_review_invite(text) to authenticated;
grant execute on function public.admin_list_reviews() to authenticated;
grant execute on function public.admin_list_review_invites() to authenticated;
grant execute on function public.admin_update_review_status(uuid, public.review_status) to authenticated;
grant execute on function public.admin_delete_review(uuid) to authenticated;
grant execute on function public.admin_revoke_review_invite(text) to authenticated;
