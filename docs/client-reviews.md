# Client reviews

## Pemakaian sehari-hari

1. Buka `https://fajri-apriliansyah.vercel.app/admin/reviews`.
2. Masuk melalui magic link yang dikirim ke email owner `fajriapril78@gmail.com`.
3. Pilih proyek, lalu klik **Buat link**.
4. Link review otomatis tersalin. Kirimkan lewat WhatsApp atau email ke client.
5. Client mengisi nama, detail opsional, rating, dan testimoni. Mereka tidak perlu login.
6. Review baru masuk ke bagian **Perlu ditinjau**. Klik **Approve** agar tampil di homepage, **Sembunyikan** untuk menolaknya, atau **Hapus** untuk menghapus permanen.

Setiap link berlaku 14 hari dan hanya dapat dipakai sekali. Link yang belum digunakan dapat dicabut dari bagian **Link aktif**.

## Setup awal

1. Jalankan kedua migration di folder `supabase/migrations/`.
2. Isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` di environment variables Vercel.
3. Atur Site URL serta Redirect URL Authentication ke `https://fajri-apriliansyah.vercel.app`.

Email admin tersimpan pada tabel `review_admins`. Untuk menambah atau mengganti admin, ubah tabel itu melalui Supabase SQL Editor.
