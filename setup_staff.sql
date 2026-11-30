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
