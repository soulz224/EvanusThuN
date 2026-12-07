-- ============================================================================
-- EVANUS Tourism Solution — Supabase PostgreSQL Schema
-- Chạy đoạn SQL này trong Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- 1. Bảng lưu Đơn đặt tour / vé / khách sạn
create table if not exists public.bookings (
  id bigint generated always as identity primary key,
  code text not null unique,
  category text not null default 'tour',
  item_name text not null,
  price text not null default 'Liên hệ',
  travel_date text,
  guests text not null default '2',
  customer_name text not null,
  customer_phone text not null,
  customer_email text not null,
  payment_method text not null default 'Chuyển khoản ngân hàng',
  notes text default '',
  status text not null default 'pending' check (status in ('pending', 'contacted', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

-- 2. Bảng lưu Yêu cầu tư vấn / đặt tour theo điểm đến
create table if not exists public.consultation_leads (
  id bigint generated always as identity primary key,
  code text not null unique,
  destination text not null default 'Tư vấn chung',
  customer_name text not null,
  customer_phone text not null,
  customer_email text default '',
  travel_date text default '',
  guests text not null default '2',
  notes text default '',
  status text not null default 'pending' check (status in ('pending', 'contacted', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

-- 3. Bật Row Level Security (RLS)
alter table public.bookings enable row level security;
alter table public.consultation_leads enable row level security;

-- Khách truy cập web được phép GỬI đơn đặt / yêu cầu tư vấn mới
create policy "Public can insert bookings"
  on public.bookings for insert
  to anon, authenticated
  with check (true);

create policy "Public can insert leads"
  on public.consultation_leads for insert
  to anon, authenticated
  with check (true);

-- Chỉ tài khoản Admin (đăng nhập bằng email của EVANUS) mới được XEM & CẬP NHẬT trạng thái
-- Thay email dưới đây nếu bạn dùng email quản trị khác
create policy "Admin can view bookings"
  on public.bookings for select
  to authenticated
  using ((auth.jwt() ->> 'email') = 'evanustourismsolution@gmail.com');

create policy "Admin can update bookings"
  on public.bookings for update
  to authenticated
  using ((auth.jwt() ->> 'email') = 'evanustourismsolution@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'evanustourismsolution@gmail.com');

create policy "Admin can view leads"
  on public.consultation_leads for select
  to authenticated
  using ((auth.jwt() ->> 'email') = 'evanustourismsolution@gmail.com');

create policy "Admin can update leads"
  on public.consultation_leads for update
  to authenticated
  using ((auth.jwt() ->> 'email') = 'evanustourismsolution@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'evanustourismsolution@gmail.com');
