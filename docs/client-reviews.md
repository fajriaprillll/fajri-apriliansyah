# Client reviews

## 1. Siapkan Supabase

1. Buat proyek di Supabase.
2. Jalankan file `supabase/migrations/202607200001_client_reviews.sql` lewat SQL Editor.
3. Salin `.env.example` menjadi `.env.local`, lalu isi URL dan **anon key** Supabase. Jangan masukkan service role key ke Vite.
4. Di Supabase Authentication, tambahkan URL deployment portfolio ke Redirect URLs agar verifikasi email dapat kembali ke halaman review.

## 2. Deploy pembuat link undangan

```bash
supabase functions deploy create-review-invite
supabase secrets set REVIEW_ADMIN_KEY="buat-random-secret-panjang" PUBLIC_SITE_URL="https://domain-portofolio-kamu.com"
```

`SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY` tersedia otomatis di Edge Function. Simpan `REVIEW_ADMIN_KEY` hanya untuk kamu.

## 3. Buat link untuk client

```bash
curl -X POST "https://YOUR_PROJECT_REF.supabase.co/functions/v1/create-review-invite" \
  -H "x-admin-key: REVIEW_ADMIN_KEY_KAMU" \
  -H "Content-Type: application/json" \
  -d '{"projectId":"bima-putra-wisata","clientEmail":"client@company.com","expiresInDays":21}'
```

Salin `reviewUrl` dari respons dan kirimkan ke client. Client wajib membuka link dari email yang sama dengan email undangan. Setiap link hanya bisa mengirim satu review.

## 4. Moderasi

Di Supabase Table Editor, buka tabel `reviews`. Ubah `status` menjadi `approved` dan isi `published_at` jika review boleh muncul di portfolio. Review yang belum disetujui tidak pernah tampil publik.
