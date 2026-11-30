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
