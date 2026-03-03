-- Invoices Table
create table if not exists public.invoices (
  id uuid default uuid_generate_v4() primary key,
  pro_id uuid references public.profiles(id) not null,
  client_id uuid references public.profiles(id) not null,
  job_id uuid references public.job_requests(id), -- Optional link to a job
  status text default 'draft' check (status in ('draft', 'sent', 'paid', 'overdue')),
  total_amount numeric not null default 0,
  due_date date,
  items jsonb default '[]'::jsonb, -- Array of { description, quantity, price }
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.invoices enable row level security;

drop policy if exists "Users can see their own invoices." on invoices;
create policy "Users can see their own invoices."
  on invoices for select
  using ( auth.uid() = pro_id or auth.uid() = client_id );

drop policy if exists "Pros can manage their invoices." on invoices;
create policy "Pros can manage their invoices."
  on invoices for all
  using ( auth.uid() = pro_id );

-- Estimates Table (similar to invoices but for quotes)
create table if not exists public.estimates (
  id uuid default uuid_generate_v4() primary key,
  pro_id uuid references public.profiles(id) not null,
  client_id uuid references public.profiles(id) not null,
  job_id uuid references public.job_requests(id),
  status text default 'draft' check (status in ('draft', 'sent', 'accepted', 'rejected')),
  total_amount numeric not null default 0,
  valid_until date,
  items jsonb default '[]'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.estimates enable row level security;

drop policy if exists "Users can see their own estimates." on estimates;
create policy "Users can see their own estimates."
  on estimates for select
  using ( auth.uid() = pro_id or auth.uid() = client_id );

drop policy if exists "Pros can manage their estimates." on estimates;
create policy "Pros can manage their estimates."
  on estimates for all
  using ( auth.uid() = pro_id );
