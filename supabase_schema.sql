-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Profiles Table
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  role text check (role in ('pro', 'homeowner')),
  full_name text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.profiles enable row level security;

-- Safely create policies
drop policy if exists "Public profiles are viewable by everyone." on profiles;
create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

drop policy if exists "Users can insert their own profile." on profiles;
create policy "Users can insert their own profile."
  on profiles for insert
  with check ( auth.uid() = id );

drop policy if exists "Users can update own profile." on profiles;
create policy "Users can update own profile."
  on profiles for update
  using ( auth.uid() = id );

-- 2. Service Pros Table
create table if not exists public.service_pros (
  id uuid references public.profiles(id) on delete cascade not null primary key,
  business_name text,
  description text,
  specialties text[],
  rating numeric default 5.0,
  reviews_count integer default 0,
  cover_image text,
  location text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Migration: Add missing columns to service_pros
do $$
begin
  if not exists (select 1 from information_schema.columns where table_name = 'service_pros' and column_name = 'business_name') then
    alter table public.service_pros add column business_name text;
  end if;
end $$;

alter table public.service_pros enable row level security;

drop policy if exists "Service pros are viewable by everyone." on service_pros;
create policy "Service pros are viewable by everyone."
  on service_pros for select
  using ( true );

drop policy if exists "Pros can update their own business info." on service_pros;
create policy "Pros can update their own business info."
  on service_pros for update
  using ( auth.uid() = id );

drop policy if exists "Pros can insert their own business info." on service_pros;
create policy "Pros can insert their own business info."
  on service_pros for insert
  with check ( auth.uid() = id );

-- 3. Job Requests Table
create table if not exists public.job_requests (
  id uuid default uuid_generate_v4() primary key,
  homeowner_id uuid references public.profiles(id),
  title text not null,
  description text not null,
  budget_range text,
  location text,
  timeframe text,
  tags text[],
  status text default 'open' check (status in ('open', 'in_progress', 'completed')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Migration: Add missing columns to job_requests
do $$
begin
  if not exists (select 1 from information_schema.columns where table_name = 'job_requests' and column_name = 'homeowner_id') then
    alter table public.job_requests add column homeowner_id uuid references public.profiles(id);
  end if;
  
  if not exists (select 1 from information_schema.columns where table_name = 'job_requests' and column_name = 'status') then
    alter table public.job_requests add column status text default 'open' check (status in ('open', 'in_progress', 'completed'));
  end if;

  if not exists (select 1 from information_schema.columns where table_name = 'job_requests' and column_name = 'bids') then
    alter table public.job_requests add column bids jsonb default '[]'::jsonb;
  end if;
end $$;

alter table public.job_requests enable row level security;

drop policy if exists "Job requests are viewable by everyone." on job_requests;
create policy "Job requests are viewable by everyone."
  on job_requests for select
  using ( true );

drop policy if exists "Homeowners can insert their own requests." on job_requests;
create policy "Homeowners can insert their own requests."
  on job_requests for insert
  with check ( auth.uid() = homeowner_id );

drop policy if exists "Homeowners can update their own requests." on job_requests;
create policy "Homeowners can update their own requests."
  on job_requests for update
  using ( auth.uid() = homeowner_id );

-- 4. Swipes Table
create table if not exists public.swipes (
  id uuid default uuid_generate_v4() primary key,
  swiper_id uuid references public.profiles(id) not null,
  target_id uuid not null,
  direction text check (direction in ('right', 'left')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(swiper_id, target_id)
);

alter table public.swipes enable row level security;

drop policy if exists "Users can see their own swipes." on swipes;
create policy "Users can see their own swipes."
  on swipes for select
  using ( auth.uid() = swiper_id );

drop policy if exists "Users can insert their own swipes." on swipes;
create policy "Users can insert their own swipes."
  on swipes for insert
  with check ( auth.uid() = swiper_id );

-- 5. Messages Table
create table if not exists public.messages (
  id uuid default uuid_generate_v4() primary key,
  sender_id uuid references public.profiles(id) not null,
  receiver_id uuid references public.profiles(id) not null,
  content text not null,
  is_read boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.messages enable row level security;

drop policy if exists "Users can see messages sent to or by them." on messages;
create policy "Users can see messages sent to or by them."
  on messages for select
  using ( auth.uid() = sender_id or auth.uid() = receiver_id );

drop policy if exists "Users can insert messages." on messages;
create policy "Users can insert messages."
  on messages for insert
  with check ( auth.uid() = sender_id );

-- 6. Reviews Table
create table if not exists public.reviews (
  id uuid default uuid_generate_v4() primary key,
  pro_id uuid references public.service_pros(id) on delete cascade not null,
  author_name text,
  rating numeric not null check (rating >= 1 and rating <= 5),
  comment text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.reviews enable row level security;

drop policy if exists "Reviews are viewable by everyone." on reviews;
create policy "Reviews are viewable by everyone."
  on reviews for select
  using ( true );

drop policy if exists "Signed-in users can leave reviews." on reviews;
create policy "Signed-in users can leave reviews."
  on reviews for insert
  with check ( auth.role() = 'authenticated' );

-- 7. Rating Aggregation View
-- Single source of truth for the `rating` and `reviews` numbers shown on
-- service-pro cards: average rating + review count per pro, computed in SQL.
create or replace view public.pro_rating_summary as
select
  sp.id as pro_id,
  round(avg(r.rating)::numeric, 2) as avg_rating,
  count(r.id) as review_count
from public.service_pros sp
left join public.reviews r on r.pro_id = sp.id
group by sp.id;

grant select on public.pro_rating_summary to anon, authenticated;

-- 8. Triggers
drop trigger if exists on_auth_user_created on auth.users;

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, role, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'persona', new.raw_user_meta_data->>'full_name');
  
  if (new.raw_user_meta_data->>'persona' = 'pro') then
    insert into public.service_pros (id, business_name)
    values (new.id, new.raw_user_meta_data->>'business_name');
  end if;
  
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
