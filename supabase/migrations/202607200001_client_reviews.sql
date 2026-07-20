create extension if not exists pgcrypto;

create type public.review_status as enum ('pending', 'approved', 'rejected');

create table public.projects (
  id text primary key,
  title text not null,
  created_at timestamptz not null default now()
);

create table public.review_invites (
  id uuid primary key default gen_random_uuid(),
  project_id text not null references public.projects(id) on delete cascade,
  client_email text not null,
  token_hash text not null unique,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  invite_id uuid not null unique references public.review_invites(id) on delete cascade,
  project_id text not null references public.projects(id) on delete cascade,
  client_name text not null check (char_length(client_name) between 2 and 100),
  client_role text check (char_length(client_role) <= 100),
  client_company text check (char_length(client_company) <= 100),
  rating smallint not null check (rating between 1 and 5),
  testimonial text not null check (char_length(testimonial) between 20 and 800),
  public_consent boolean not null default false,
  status public.review_status not null default 'pending',
  published_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;
alter table public.review_invites enable row level security;
alter table public.reviews enable row level security;

create policy "Public can read approved reviews" on public.reviews for select using (status = 'approved' and public_consent = true);

create or replace view public.approved_reviews with (security_invoker = true) as
  select r.id, r.client_name, r.client_role, r.client_company, r.rating, r.testimonial, r.published_at, p.title as project_title
  from public.reviews r
  join public.projects p on p.id = r.project_id
  where r.status = 'approved' and r.public_consent = true;

create or replace function public.get_review_invite(p_token text)
returns table (project_title text, expires_at timestamptz, is_valid boolean)
language sql
security definer
set search_path = public
as $$
  select p.title, i.expires_at, i.used_at is null and i.expires_at > now()
  from public.review_invites i
  join public.projects p on p.id = i.project_id
  where i.token_hash = encode(extensions.digest(p_token, 'sha256'), 'hex')
  limit 1;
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

  if lower(coalesce(auth.jwt() ->> 'email', '')) <> lower(current_invite.client_email) then
    raise exception 'This email is not allowed to use this invitation';
  end if;

  insert into public.reviews (invite_id, project_id, client_name, client_role, client_company, rating, testimonial, public_consent)
  values (current_invite.id, current_invite.project_id, trim(p_client_name), nullif(trim(p_client_role), ''), nullif(trim(p_client_company), ''), p_rating, trim(p_testimonial), p_public_consent)
  returning id into new_review_id;

  update public.review_invites set used_at = now() where id = current_invite.id;
  return new_review_id;
end;
$$;

grant execute on function public.get_review_invite(text) to anon, authenticated;
grant execute on function public.submit_project_review(text, text, text, text, smallint, text, boolean) to authenticated;
grant select on public.approved_reviews to anon, authenticated;

insert into public.projects (id, title) values
  ('bima-putra-wisata', 'Bima Putra Wisata'),
  ('biam-learning', 'Halo Biam!'),
  ('simple-learning', 'Quiz Master!')
on conflict (id) do update set title = excluded.title;
