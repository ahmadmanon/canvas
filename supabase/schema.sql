-- شغّل هذا الملف كاملًا مرة واحدة في Supabase: SQL Editor ثم Run
create extension if not exists btree_gist;

create table if not exists public.bookings (
  id          bigint generated always as identity primary key,
  day         date     not null,
  start_hour  smallint not null check (start_hour between 12 and 21),
  hours       smallint not null check (hours between 2 and 3),
  slot        int4range generated always as (int4range(start_hour::int, (start_hour + hours)::int)) stored,
  name        text     not null check (char_length(name) between 2 and 60),
  phone       text     not null check (phone ~ '^[0-9+ -]{7,15}$'),
  service     text     not null check (char_length(service) <= 40),
  people      smallint not null check (people between 1 and 50),
  created_at  timestamptz not null default now(),
  check (start_hour + hours <= 23),
  -- يمنع حجزين متداخلين في نفس اليوم حتى لو ضغطا في اللحظة نفسها
  constraint no_overlap exclude using gist (day with =, slot with &&),
  -- يمنع الحجوزات الوهمية: حجز واحد لكل رقم في اليوم
  constraint one_per_phone_day unique (day, phone)
);

-- أهم سطرين للأمان: تفعيل RLS وعدم إنشاء أي سياسة، فيُمنع أي دخول مباشر
-- من المتصفح. الوصول يتم فقط من الخادم بالمفتاح السري (الذي يتجاوز RLS).
alter table public.bookings enable row level security;
revoke all on public.bookings from anon, authenticated;
