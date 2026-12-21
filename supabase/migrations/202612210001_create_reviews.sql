create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  reviewer_name text not null,
  rating integer not null check (rating between 1 and 5),
  year integer,
  text text not null,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  token_hash text,
  created_at timestamptz not null default now(),
  moderated_at timestamptz
);

create index if not exists reviews_status_created_idx
  on public.reviews (status, created_at desc);

alter table public.reviews enable row level security;

create policy "Public can read approved reviews"
  on public.reviews
  for select
  using (status = 'approved');
