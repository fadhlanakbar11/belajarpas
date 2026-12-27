# BelajarPas

Demo statis HTML, CSS, dan JavaScript dengan API serverless Vercel. Hasil kuis disimpan di PostgreSQL Railway. Tidak ada akun admin atau endpoint publik untuk membaca data.

## Jalankan secara lokal

1. Pasang Node.js, lalu jalankan `npm install`.
2. Salin `.env.example` menjadi `.env.local` dan isi `DATABASE_URL` dari PostgreSQL Railway.
3. Pasang Vercel CLI (`npm install --global vercel`), lalu jalankan `vercel dev`.
4. Buka URL lokal yang ditampilkan Vercel CLI.

Frontend statis tetap bisa dibuka langsung, tetapi penyimpanan kuis bekerja hanya lewat API Vercel dengan database yang sudah dikonfigurasi.

## Deploy demo

1. Buat PostgreSQL di Railway, lalu aktifkan koneksi publik untuk layanan database.
2. Salin connection URL database Railway. Jangan memasukkan kredensial ini ke file frontend atau mengunggahnya ke Git.
3. Push folder proyek ke repository GitHub, lalu impor repository tersebut ke Vercel.
4. Di pengaturan Vercel, tambahkan environment variables:
   - `DATABASE_URL`: connection URL Railway.
   - `DATABASE_SSL`: `true` untuk koneksi publik Railway.
5. Deploy. Vercel menyajikan file statis dan fungsi `/api/submissions`; tabel `quiz_submissions` dibuat otomatis saat hasil kuis pertama kali disimpan. `schema.sql` tersedia jika tabel ingin dibuat manual.
6. Coba kuis memakai data dummy dan pastikan status penyimpanan menyatakan berhasil.

Nama, email, jenis hasil, dan jawaban disimpan untuk demo. Pengguna diminta menyetujui penyimpanan dan diberi tahu untuk memakai data dummy; jangan gunakan data sensitif atau data orang lain.

Foto hero memakai foto Unsplash yang ditampilkan lewat CDN Unsplash.
