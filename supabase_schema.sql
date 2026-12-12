-- FOUNDERS MARKET initial Supabase/Postgres schema.
-- Run only after creating a Supabase project and reviewing security policies.
create extension if not exists pgcrypto;

create type public.app_role as enum ('customer','seller','admin');
create type public.product_status as enum ('draft','active','paused','rejected');
create type public.order_status as enum ('pending_payment','paid','processing','shipped','delivered','cancelled','refunded');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  role public.app_role not null default 'customer',
  created_at timestamptz not null default now()
);

create table public.sellers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references public.profiles(id),
  shop_name text not null,
  description text,
  phone text not null,
  district text,
  verification_status text not null default 'pending'
    check (verification_status in ('pending','verified','rejected','suspended')),
  created_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid references public.sellers(id),
  is_founders_product boolean not null default false,
  category_id uuid references public.categories(id),
  name text not null,
  description text,
  price_ugx bigint not null check (price_ugx >= 0),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  image_url text,
  status public.product_status not null default 'draft',
  created_at timestamptz not null default now(),
  check ((is_founders_product and seller_id is null) or (not is_founders_product and seller_id is not null))
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles(id),
  status public.order_status not null default 'pending_payment',
  currency char(3) not null default 'UGX',
  subtotal_ugx bigint not null check (subtotal_ugx >= 0),
  delivery_fee_ugx bigint not null default 0 check (delivery_fee_ugx >= 0),
  total_ugx bigint not null check (total_ugx >= 0),
  delivery_name text not null,
  delivery_phone text not null,
  delivery_address text not null,
  payment_provider text,
  payment_reference text,
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id),
  seller_id uuid references public.sellers(id),
  product_name_snapshot text not null,
  unit_price_ugx bigint not null check (unit_price_ugx >= 0),
  quantity integer not null check (quantity > 0),
  commission_rate numeric(5,2) not null default 7.00 check (commission_rate between 0 and 100)
);

create table public.seller_payouts (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.sellers(id),
  order_item_id uuid not null unique references public.order_items(id),
  gross_ugx bigint not null,
  commission_ugx bigint not null,
  net_ugx bigint not null,
  status text not null default 'pending' check (status in ('pending','approved','paid','held')),
  created_at timestamptz not null default now()
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles(id),
  product_id uuid not null references public.products(id),
  order_id uuid not null references public.orders(id),
  rating integer not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now(),
  unique(customer_id, product_id, order_id)
);

create index products_status_idx on public.products(status);
create index products_category_idx on public.products(category_id);
create index products_seller_idx on public.products(seller_id);
create index orders_customer_idx on public.orders(customer_id);
create index order_items_seller_idx on public.order_items(seller_id);

-- IMPORTANT SECURITY WORK BEFORE GO-LIVE:
-- Enable RLS on every table. Add policies so customers only read/update their
-- own profile and orders; sellers only manage their own shop/products and see
-- their own order items; only verified sellers' active products are public;
-- admins are granted access through a server-verified admin role.
-- Never put the Supabase service_role key in browser or Android code.
-- Create orders and decrement stock through a trusted server-side function.
