-- Jalankan sekali di Supabase: SQL Editor → New query → Run

create table if not exists atm_accounts (
  username    text primary key,
  nama        text,
  no_kartu    text,
  no_rekening text,
  pin         text not null,
  saldo       bigint not null default 0,
  created_at  timestamptz default now()
);

create table if not exists atm_transactions (
  id          bigint generated always as identity primary key,
  username    text not null,
  tipe        text check (tipe in ('masuk','keluar')),
  judul       text,
  sub         text,
  nominal     bigint,
  saldo_akhir bigint,
  created_at  timestamptz default now()
);

alter table atm_accounts     enable row level security;
alter table atm_transactions enable row level security;

drop policy if exists "demo_all" on atm_accounts;
drop policy if exists "demo_all" on atm_transactions;
create policy "demo_all" on atm_accounts     for all using (true) with check (true);
create policy "demo_all" on atm_transactions for all using (true) with check (true);

-- Aktifkan realtime (saldo, mutasi, dan status pesanan)
alter publication supabase_realtime add table atm_accounts;
alter publication supabase_realtime add table atm_transactions;
-- Jika orders/products belum realtime, jalankan juga:
-- alter publication supabase_realtime add table orders;
-- alter publication supabase_realtime add table products;
