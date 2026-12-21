-- Reference copy of the migration applied to the Supabase project `herramientas-bot` (ref hqgptlipvgrpkumdkmqa).
-- The canonical copy lives in Supabase; this file is the documentation mirror for the repo.

create table if not exists public.case_submissions (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  cedula text not null,
  phone text not null,
  email text,
  business_type text,
  income_source text,
  main_goal text,
  notes text,
  status text not null default 'pending_review',
  created_at timestamptz not null default now()
);

alter table public.case_submissions enable row level security;

create policy "anon_insert_only" on public.case_submissions
  for insert to anon with check (true);

create policy "no_select_anon" on public.case_submissions
  for select to anon using (false);

create policy "no_update_anon" on public.case_submissions
  for update to anon using (false) with check (false);

create policy "no_delete_anon" on public.case_submissions
  for delete to anon using (false);
