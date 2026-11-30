-- Jalankan sekali di Supabase (setelah setup_atm.sql)
alter table profiles            add column if not exists hp text;
alter table supplier_deliveries add column if not exists supplier_user text;

-- Peran yang dipakai di profiles.role:
--   admin    = Owner (juragan)       → owner.html (+ kasir, karyawan, supplier, rekening)
--   kasir    = Kasir Admin           → kasir.html
--   karyawan = Karyawan (lama: user) → karyawan.html
--   supplier = Pemasok               → supplier.html
--   customer = Pelanggan             → index.html, atm.html
-- Buat akun kasir/karyawan lewat Owner → tab Akun.

-- ============================================================
-- Perbaikan error: "new row violates row-level security policy"
-- Beri akses baca/tulis ke tabel yang dipakai aplikasi (mode demo).
-- Aman dijalankan berulang kali. Tabel yang belum ada dilewati.
-- ============================================================
do $$
declare t text;
begin
  foreach t in array array['supplier_deliveries','profiles','products','orders','vouchers','cash_mutations','chat_messages','atm_accounts','atm_transactions']
  loop
    if to_regclass('public.'||t) is not null then
      execute format('alter table public.%I enable row level security', t);
      execute format('drop policy if exists "demo_all" on public.%I', t);
      execute format('create policy "demo_all" on public.%I for all using (true) with check (true)', t);
    end if;
  end loop;
end $$;

-- Longgarkan kolom wajib (NOT NULL) tanpa default di supplier_deliveries
-- agar insert dari portal pemasok tidak gagal karena kolom bawaan tabel lama (mis. kurir).
do $$
declare c record;
begin
  for c in select column_name from information_schema.columns
           where table_schema='public' and table_name='supplier_deliveries'
             and is_nullable='NO' and column_default is null
             and column_name not in ('id','resi')
  loop
    execute format('alter table public.supplier_deliveries alter column %I drop not null', c.column_name);
  end loop;
end $$;

-- Foto produk / sample dari pemasok (disimpan sebagai gambar kecil berbentuk teks)
alter table products            add column if not exists gambar text;
alter table supplier_deliveries add column if not exists gambar text;

-- ============================================================
-- Perbaikan error: violates check constraint "profiles_role_check"
-- Izinkan semua peran baru. Status juga dilonggarkan agar tidak bentrok.
-- ============================================================
alter table profiles drop constraint if exists profiles_role_check;
alter table profiles add  constraint profiles_role_check
  check (role in ('admin','kasir','karyawan','user','supplier','customer'));

alter table profiles drop constraint if exists profiles_status_check;
alter table profiles add  constraint profiles_status_check
  check (status in ('aktif','pending','ditolak'));

-- Pastikan kolom foto ada, lalu muat ulang cache skema API Supabase
-- (perbaikan error: Could not find the 'gambar' column ... in the schema cache)
alter table products            add column if not exists gambar text;
alter table supplier_deliveries add column if not exists gambar text;
alter table supplier_deliveries add column if not exists supplier_user text;
alter table profiles            add column if not exists hp text;
notify pgrst, 'reload schema';
