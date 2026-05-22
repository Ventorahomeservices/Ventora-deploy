-- ================================================================
-- VENTORA HOME SERVICES — Supabase Database Schema
-- Run this in Supabase SQL Editor to set up all tables
-- ================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ── Customers ───────────────────────────────────────────────────
create table if not exists customers (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  phone       text,
  email       text,
  address     text,
  city        text,
  state       text default 'TX',
  zip         text,
  notes       text default '',
  tags        text[] default '{}',
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- ── Leads ────────────────────────────────────────────────────────
create table if not exists leads (
  id                uuid primary key default uuid_generate_v4(),
  customer_name     text not null,
  phone             text,
  email             text,
  address           text,
  service_category  text not null,
  description       text,
  preferred_dates   text,
  urgency           text default 'flexible',
  budget_range      text,
  consent           boolean default false,
  status            text default 'new',
  photos            text[] default '{}',
  customer_id       uuid references customers(id),
  created_at        timestamptz default now()
);

-- ── Estimates ────────────────────────────────────────────────────
create table if not exists estimates (
  id                uuid primary key default uuid_generate_v4(),
  estimate_number   text unique not null,
  customer_id       uuid references customers(id) not null,
  line_items        jsonb default '[]',
  subtotal          numeric(10,2) default 0,
  tax_rate          numeric(5,2) default 8.25,
  tax_amount        numeric(10,2) default 0,
  discount          numeric(10,2) default 0,
  total             numeric(10,2) default 0,
  status            text default 'draft',
  notes             text default '',
  valid_until       date,
  terms             text default '',
  customer_approved boolean default false,
  approved_at       timestamptz,
  job_id            uuid,
  created_at        timestamptz default now()
);

-- ── Jobs ─────────────────────────────────────────────────────────
create table if not exists jobs (
  id                   uuid primary key default uuid_generate_v4(),
  job_number           text unique not null,
  customer_id          uuid references customers(id) not null,
  estimate_id          uuid references estimates(id),
  title                text not null,
  description          text,
  service_category     text,
  status               text default 'new',
  scheduled_date       date,
  arrival_window_start text,
  arrival_window_end   text,
  completed_at         timestamptz,
  notes                text default '',
  materials            jsonb default '[]',
  before_photos        text[] default '{}',
  after_photos         text[] default '{}',
  invoice_id           uuid,
  created_at           timestamptz default now()
);

-- ── Invoices ─────────────────────────────────────────────────────
create table if not exists invoices (
  id               uuid primary key default uuid_generate_v4(),
  invoice_number   text unique not null,
  customer_id      uuid references customers(id) not null,
  job_id           uuid references jobs(id),
  estimate_id      uuid references estimates(id),
  line_items       jsonb default '[]',
  subtotal         numeric(10,2) default 0,
  tax_rate         numeric(5,2) default 8.25,
  tax_amount       numeric(10,2) default 0,
  discount         numeric(10,2) default 0,
  total            numeric(10,2) default 0,
  amount_paid      numeric(10,2) default 0,
  balance_due      numeric(10,2) default 0,
  status           text default 'draft',
  payment_method   text,
  payment_notes    text default '',
  due_date         date,
  paid_at          timestamptz,
  notes            text default '',
  terms            text default '',
  customer_signed  boolean default false,
  created_at       timestamptz default now()
);

-- ── Settings (single row) ────────────────────────────────────────
create table if not exists settings (
  id               uuid primary key default uuid_generate_v4(),
  company_name     text default 'Ventora Home Services',
  tagline          text default 'Modern Upgrades. Done Right.',
  secondary_phrase text default 'Veteran Owned & Operated',
  phone            text,
  email            text,
  address          text,
  city             text,
  state            text default 'TX',
  zip              text,
  logo_url         text default '',
  labor_rate       numeric(8,2) default 85,
  trip_fee         numeric(8,2) default 50,
  tax_rate         numeric(5,2) default 8.25,
  default_terms    text default '',
  review_link      text default '',
  services         text[] default '{}',
  updated_at       timestamptz default now()
);

-- Insert default settings row
insert into settings (id) values (uuid_generate_v4())
on conflict do nothing;

-- ── Row Level Security ───────────────────────────────────────────
-- Enable RLS on all tables (admin only via service role)
alter table customers enable row level security;
alter table leads enable row level security;
alter table estimates enable row level security;
alter table jobs enable row level security;
alter table invoices enable row level security;
alter table settings enable row level security;

-- Allow authenticated users full access (admin app)
create policy "Authenticated users can do everything on customers"
  on customers for all using (auth.role() = 'authenticated');

create policy "Authenticated users can do everything on leads"
  on leads for all using (auth.role() = 'authenticated');

create policy "Authenticated users can do everything on estimates"
  on estimates for all using (auth.role() = 'authenticated');

create policy "Authenticated users can do everything on jobs"
  on jobs for all using (auth.role() = 'authenticated');

create policy "Authenticated users can do everything on invoices"
  on invoices for all using (auth.role() = 'authenticated');

create policy "Authenticated users can do everything on settings"
  on settings for all using (auth.role() = 'authenticated');

-- ── Auto-update timestamps ────────────────────────────────────────
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger customers_updated_at before update on customers
  for each row execute procedure update_updated_at();

create trigger settings_updated_at before update on settings
  for each row execute procedure update_updated_at();
