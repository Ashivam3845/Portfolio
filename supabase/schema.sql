-- ============================================================================
-- Portfolio Admin CMS Schema for Supabase Postgres
-- Hardened per Supabase security & RLS best practices:
--   - Uses private schema for SECURITY DEFINER admin helper
--   - Verifies GitHub identity via auth.identities (NOT mutable user_metadata!)
--   - Explicit least-privilege table grants + RLS on every public table
--   - Fixed search_path on all functions
-- ============================================================================

create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

-- 1. Admin allowlist (strictly restricts write access to your GitHub account)
create table if not exists public.admin_allowlist (
  github_username text primary key,
  github_user_id text,
  note text not null default '',
  created_at timestamptz not null default now()
);

-- Seed owner account (matched case-insensitively on verified auth.identities)
insert into public.admin_allowlist (github_username, note)
values ('Ashivam3845', 'Portfolio owner')
on conflict (github_username) do nothing;

alter table public.admin_allowlist enable row level security;
revoke all on public.admin_allowlist from public, anon, authenticated;

-- Helper function in non-exposed private schema.
-- Verifies auth.uid() is present and matches an immutable GitHub OAuth identity
-- in auth.identities (never trusts editable user_metadata claims).
create or replace function private.is_portfolio_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from auth.identities i
    inner join public.admin_allowlist a
      on (
        (a.github_user_id is not null and i.provider_id = a.github_user_id)
        or lower(coalesce(i.identity_data ->> 'user_name', i.identity_data ->> 'preferred_username', '')) = lower(a.github_username)
      )
    where (select auth.uid()) is not null
      and i.user_id = (select auth.uid())
      and i.provider = 'github'
  );
$$;

revoke all on function private.is_portfolio_admin() from public, anon;
grant execute on function private.is_portfolio_admin() to authenticated;

-- 2. Structured portfolio content (one JSONB document per section key)
create table if not exists public.portfolio_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.portfolio_content enable row level security;
grant select on public.portfolio_content to anon, authenticated;
grant insert, update, delete on public.portfolio_content to authenticated;

drop policy if exists "Public can read portfolio content" on public.portfolio_content;
create policy "Public can read portfolio content"
  on public.portfolio_content
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can insert portfolio content" on public.portfolio_content;
create policy "Admins can insert portfolio content"
  on public.portfolio_content
  for insert
  to authenticated
  with check ((select private.is_portfolio_admin()));

drop policy if exists "Admins can update portfolio content" on public.portfolio_content;
create policy "Admins can update portfolio content"
  on public.portfolio_content
  for update
  to authenticated
  using ((select private.is_portfolio_admin()))
  with check ((select private.is_portfolio_admin()));

drop policy if exists "Admins can delete portfolio content" on public.portfolio_content;
create policy "Admins can delete portfolio content"
  on public.portfolio_content
  for delete
  to authenticated
  using ((select private.is_portfolio_admin()));

-- 3. Blog posts table (Markdown content, draft/publish support)
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  date text not null,
  tags text[] not null default '{}',
  image text not null default '',
  image_alt text not null default '',
  content text not null default '',
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists blog_posts_date_idx on public.blog_posts (date desc);
create index if not exists blog_posts_published_idx on public.blog_posts (published);

alter table public.blog_posts enable row level security;
grant select on public.blog_posts to anon, authenticated;
grant insert, update, delete on public.blog_posts to authenticated;

drop policy if exists "Public can read published blog posts" on public.blog_posts;
create policy "Public can read published blog posts"
  on public.blog_posts
  for select
  to anon, authenticated
  using (published = true or (select private.is_portfolio_admin()));

drop policy if exists "Admins can insert blog posts" on public.blog_posts;
create policy "Admins can insert blog posts"
  on public.blog_posts
  for insert
  to authenticated
  with check ((select private.is_portfolio_admin()));

drop policy if exists "Admins can update blog posts" on public.blog_posts;
create policy "Admins can update blog posts"
  on public.blog_posts
  for update
  to authenticated
  using ((select private.is_portfolio_admin()))
  with check ((select private.is_portfolio_admin()));

drop policy if exists "Admins can delete blog posts" on public.blog_posts;
create policy "Admins can delete blog posts"
  on public.blog_posts
  for delete
  to authenticated
  using ((select private.is_portfolio_admin()));

-- Automatic updated_at trigger with locked search_path
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke all on function public.touch_updated_at() from public, anon, authenticated;

drop trigger if exists portfolio_content_touch_updated_at on public.portfolio_content;
create trigger portfolio_content_touch_updated_at
  before update on public.portfolio_content
  for each row execute function public.touch_updated_at();

drop trigger if exists blog_posts_touch_updated_at on public.blog_posts;
create trigger blog_posts_touch_updated_at
  before update on public.blog_posts
  for each row execute function public.touch_updated_at();
