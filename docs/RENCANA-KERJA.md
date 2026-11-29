# Rencana Kerja — Website KESMA (Step by Step)

Dokumen pendamping PRD. PRD menjawab **apa** yang dibangun; dokumen ini menjawab **urutan, siapa mengerjakan apa, dan kapan dianggap selesai**.

---

## 0. Prinsip Kerja

1. **Satu tahap = satu hasil yang bisa dilihat.** Tidak ada tahap yang "selesai di kepala".
2. **Tidak lanjut sebelum lulus kriteria terima.** Tahap yang belum lulus ditahan, bukan ditinggal.
3. **Setiap tahap punya slot revisi.** Perubahan itu normal — saya siapkan 2 putaran revisi per tahap tanpa biaya waktu tambahan. Revisi ke-3 dan seterusnya berarti kebutuhan awal kurang jelas, dan kita perbaiki spesifikasinya dulu.
4. **Anda melihat hasil di browser, bukan deskripsi.** Tiap tahap saya kirim: link preview (Vercel preview deployment) atau screenshot + langkah verifikasi.
5. **Konten nyata, bukan dummy.** Tempat yang belum ada datanya dibiarkan kosong atau ditandai jelas `[contoh]`. Tidak ada angka palsu yang terlihat seperti data asli.

---

## 1. Yang Harus Anda Siapkan

### 1.1 Akun & akses (semua gratis)

| # | Yang disiapkan | Untuk apa | Perkiraan waktu | Status |
|---|---|---|---|---|
| 1 | **Akun GitHub** + repo `bem-kesma-website` (private) | Tempat kode & riwayat perubahan | 10 menit | ⬜ |
| 2 | **Akun Supabase** → project baru, region **Singapore** | Database, auth, storage | 15 menit | ⬜ |
| 3 | **Akun Vercel** (login pakai GitHub) | Hosting & preview tiap tahap | 5 menit | ⬜ |
| 4 | **Akun Cloudflare** → Turnstile (free) | Anti-spam form aspirasi & login | 10 menit | ⬜ |
| 5 | **Akun DomaiNesia** + beli domain | Alamat situs | 15 menit | nanti (Tahap 10) |
| 6 | **Akun Resend** (opsional) | Email notifikasi ke pelapor | 10 menit | v1.1 |
| 7 | **Akun UptimeRobot / Better Stack** (opsional) | Monitoring situs mati | 5 menit | Tahap 9 |

Catatan: Node.js **sudah terpasang** di komputer Anda (v22.18) dan git sudah ada. Tidak perlu install apa pun secara lokal.

### 1.2 Token / kunci (INI YANG PALING PENTING)

**Aturan keras: jangan pernah mengirim kunci di chat.** Saya tidak akan meminta, mengetik, atau menyimpan kunci Anda di percakapan. Cara yang benar: saya siapkan file `.env.local` berisi nama variabel kosong, Anda isi sendiri lewat VS Code/Notepad.

| Variabel | Diambil dari | Sifat | Dipakai untuk |
|---|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API | publik (aman) | Koneksi client |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | idem | publik (aman, dibatasi RLS) | Koneksi client |
| `SUPABASE_SERVICE_ROLE_KEY` | idem | **RAHASIA — bisa menembus RLS** | Hanya server (server action, job) |
| `SUPABASE_DB_URL` | Supabase → Database → Connection string | **RAHASIA** | Migrasi & backup |
| `TURNSTILE_SITE_KEY` | Cloudflare → Turnstile | publik | Widget anti-spam |
| `TURNSTILE_SECRET_KEY` | idem | **RAHASIA** | Verifikasi server |
| `NEXT_PUBLIC_SITE_URL` | Anda tentukan | publik | Metadata, canonical URL |
| `ADMIN_EMAILS` (opsional) | Anda tentukan | internal | Whitelist undangan admin |

Aturan tambahan:
- `.env.local` **tidak pernah** masuk git (sudah ada di `.gitignore`).
- Untuk Vercel, variabel dimasukkan lewat dashboard Vercel (Settings → Environment Variables), bukan file.
- Bila sebuah kunci pernah terekspos (screenshot, chat, commit), **rotasi dulu** di Supabase, baru lanjut. Kunci yang sudah bocor dianggap mati.

### 1.3 Aset konten

| Aset | Detail | Kapan dibutuhkan |
|---|---|---|
| Logo BEM / KESMA | SVG lebih baik; PNG minimal 1000px, latar transparan | Tahap 2 |
| Warna & font resmi | Bila ada panduan branding | Tahap 2 |
| Nama lengkap BEM + nama kampus | Untuk header, footer, SEO, domain | Tahap 2 |
| Struktur departemen | Kepala, sekretaris, staff + jabatan | Tahap 3 |
| Foto anggota | 1:1, minimal 800×800, pencahayaan seragam bila bisa | Tahap 3 |
| Deskripsi departemen, visi, misi | 1–3 paragraf, bahasa Indonesia | Tahap 3 |
| Kontak resmi | Email, Instagram, ruang sekretariat, jam layanan | Tahap 3 |
| Teks program kerja | Aspirasi, Kesma Peduli, Beasiswara, Info Event | Tahap 3 |
| 3–5 beasiswa nyata | Untuk uji isi & tampilan | Tahap 5 |
| 3–5 event nyata/terjadwal | idem | Tahap 6 |
| Kebijakan privasi | Saya buat draf, Anda & pengurus review | Tahap 7 |

### 1.4 Keputusan yang saya butuh (bisa dijawab sambil jalan)

1. Email + nama untuk 4 peran admin (super admin **2 orang**).
2. Aspirasi anonim: boleh atau wajib identitas? *Rekomendasi: boleh, default anonim.*
3. Pilihan arah visual: **A (Lo-Fi "Surat Mahasiswa")** atau **B (Swiss "Institusi Bersih")** — lihat `DESIGN-DIRECTION.md`.
4. Nama domain: `kesma-bem.my.id` atau yang lain?

---

## 2. Struktur Proyek

```
bem-kesma-website/
├─ docs/
│  ├─ PRD-website-kesma.md        Spesifikasi produk
│  ├─ RENCANA-KERJA.md            Dokumen ini
│  ├─ DESIGN-DIRECTION.md         Arah visual & token
│  └─ HANDOVER.md                 (Tahap 10) panduan pengurus berikutnya
├─ src/
│  ├─ app/
│  │  ├─ (public)/                Halaman publik
│  │  ├─ admin/                   Panel admin
│  │  └─ api/                     Route handler (Turnstile, cron)
│  ├─ components/
│  │  ├─ ui/                      Komponen dasar (button, input, card)
│  │  └─ sections/                Blok halaman
│  ├─ lib/
│  │  ├─ supabase/                Client & server client
│  │  ├─ validation/              Skema Zod
│  │  └─ auth/                    Peran, guard, RBAC
│  └─ styles/
├─ supabase/
│  ├─ migrations/                 SQL skema + RLS (berurutan)
│  └─ seed.sql                    Data contoh lokal
├─ .env.local                     (tidak di-commit) — Anda isi
└─ .env.example                   Daftar variabel tanpa nilai
```

---

## 3. Tahap Pengerjaan

Ringkasan: **10 tahap, ± 8 minggu part-time.** Urutan sengaja menaruh Beasiswa & Event sebelum Aspirasi supaya situs punya isi nyata lebih cepat dan alur auth/publish teruji dengan risiko rendah sebelum modul paling sensitif.

---

### Tahap 1 — Penyiapan & Fondasi
**Tujuan:** kerangka proyek jalan, bisa di-deploy, standar kode terkunci.

**Saya kerjakan:**
- Scaffold Next.js + TypeScript + Tailwind + shadcn/ui
- Struktur folder sesuai §2, ESLint + Prettier, `typecheck` script
- Halaman kosong: `/`, `/profil`, `/aspirasi`, `/beasiswara`, `/event`, `/admin/login` (isi placeholder)
- `.env.example` lengkap + `.env.local` kosong untuk Anda isi
- CI GitHub Actions: lint, typecheck, build, `npm audit`
- Deploy pertama ke Vercel (preview URL)

**Anda siapkan:** akun GitHub + Supabase + Vercel; isi `.env.local`.

**Kriteria terima:**
- `npm run build` hijau, `npm run typecheck` hijau
- Preview URL Vercel terbuka, semua rute mengembalikan 200
- `.env.local` tidak terlihat di repo (`git status` bersih)

**Estimasi:** 2–3 hari.

---

### Tahap 2 — Design System & Komponen
**Tujuan:** satu bahasa visual yang dipakai semua halaman, bukan tempelan per halaman.

**Saya kerjakan:**
- Token warna, tipografi, spasi, radius, bayangan → CSS variables + Tailwind theme
- Komponen dasar: Button, Input, Textarea, Select, Checkbox, Badge, Card, Alert, Dialog, Tabs, Breadcrumb, Empty state, Skeleton
- Layout shell: header + nav mobile, footer
- Halaman `/design` (internal) sebagai katalog komponen — biar revisi visual cepat
- Audit kontras (WCAG AA) untuk semua pasangan warna

**Anda siapkan:** logo, warna resmi (bila ada), nama lengkap.

**Kriteria terima:** katalog `/design` menampilkan semua komponen dalam semua state (default/hover/focus/disabled/error); kontras teks ≥ 4.5:1; tidak ada font eksternal yang memperlambat LCP.

**Estimasi:** 3 hari.

---

### Tahap 3 — Halaman Profil
**Tujuan:** wajah departemen yang menjelaskan siapa, apa, dan bagaimana dihubungi.

**Saya kerjakan:**
- Hero profil, deskripsi, visi/misi, 4 kartu program kerja
- Bagan struktur + grid anggota (foto, nama, jabatan, tugas)
- Kontak & jam layanan, tautan sosial
- Data tahap ini: **file konten statis** dulu (`src/content/profile.ts`) supaya bisa direview tanpa database
- Responsif 360px → 1440px, semua gambar `next/image`

**Anda siapkan:** §1.3 aset profil.

**Kriteria terima:** tampil benar di 360/768/1280 px; Lighthouse mobile Performance & Accessibility ≥ 90; semua teks nyata (tidak ada "Lorem ipsum").

**Estimasi:** 4 hari.

---

### Tahap 4 — Autentikasi & RBAC
**Tujuan:** pintu admin terkunci rapi sebelum ada data sensitif.

**Saya kerjakan:**
- Skema Supabase: `profiles`, `app_role`, `audit_logs`, `settings` + **RLS** + fungsi `is_staff()`
- Login email+password (tanpa signup), reset password, MFA TOTP untuk super admin
- Middleware proteksi `/admin/*` + guard per peran di server
- Panel admin kosong: dashboard per peran, menu sesuai hak
- Undangan admin oleh super admin
- Uji: staff_beasiswa tidak bisa membuka `/admin/aspirasi` (403), bukan sekadar menu tersembunyi

**Anda siapkan:** email 4 admin; isi `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_DB_URL`.

**Kriteria terima:** 4 skenario akses diuji dan lulus (lihat matriks RBAC PRD §9); tidak ada halaman admin yang bisa diakses tanpa sesi; audit log mencatat login dan perubahan peran.

**Estimasi:** 3 hari.

---

### Tahap 5 — Beasiswara
**Tujuan:** modul konten pertama yang lengkap (publik + admin), jadi pola untuk modul berikutnya.

**Saya kerjakan:**
- Tabel `scholarships` + RLS + migrasi
- Publik: daftar (filter kategori/status, sortir deadline, pencarian), detail, badge sisa hari, ekspor `.ics`
- Admin: tabel, form dengan validasi Zod, draft/preview/publish/jadwal/arsip, unggah panduan PDF ke Storage privat
- Status buka/tutup dihitung dari tanggal (bukan input manual)
- ISR revalidate 60 detik

**Anda siapkan:** 3–5 beasiswa nyata untuk uji isi.

**Kriteria terima:** beasiswa baru tampil di situs < 5 detik setelah publish; beasiswa kedaluwarsa tidak muncul di "Buka Sekarang"; staff_beasiswa tidak bisa mengubah event/aspirasi; unggahan > 10 MB ditolak dengan pesan jelas.

**Estimasi:** 5 hari.

---

### Tahap 6 — Info Event
**Tujuan:** modul konten kedua; memastikan pola CRUD bisa dipakai ulang.

**Saya kerjakan:**
- Tabel `events` + RLS
- Publik: tab Mendatang/Sudah lewat, filter bulan & mode, detail dengan peta & `.ics`
- Admin: CRUD, duplikat event, poster 4:5, arsip otomatis 30 hari setelah selesai
- Peringatan dashboard: event < 3 hari tanpa tautan pendaftaran

**Anda siapkan:** 3–5 event nyata + poster.

**Kriteria terima:** event lewat otomatis pindah tab tanpa aksi manual; poster teroptimasi < 200 KB; zona waktu selalu WIB eksplisit.

**Estimasi:** 4 hari.

---

### Tahap 7 — Aspirasi (sisi publik)
**Tujuan:** kanal pengaduan yang aman, jelas, dan bisa dilacak.

**Saya kerjakan:**
- Tabel `aspirations`, `aspiration_attachments`, `aspiration_updates`, penghitung kode tiket
- Form 4 langkah (kategori → isi → identitas/anonim → konfirmasi) + simpan draf di `sessionStorage`
- Validasi Zod dua sisi, Turnstile, rate limit berbasis tabel Supabase (10/jam per IP-hash)
- Layar sukses dengan kode tiket + tombol salin
- `/aspirasi/lacak`: input kode + verifikasi kepemilikan opsional, timeline status publik
- Halaman `/kebijakan-privasi` + persetujuan wajib sebelum kirim
- Unggah lampiran ke bucket privat, signed URL 5 menit

**Anda siapkan:** keputusan anonim, teks kebijakan privasi (saya drafkan).

**Kriteria terima:** kiriman anonim benar-benar tidak menyimpan identitas (dicek di database); spam identik 5× dalam 1 jam tertahan; pengguna bisa melacak status tanpa akun; form selesai tanpa mouse; tidak ada data aspirasi yang bisa dibaca tanpa sesi staff (dibuktikan dengan query anon key).

**Estimasi:** 5 hari.

---

### Tahap 8 — Aspirasi (sisi admin)
**Tujuan:** pengaduan berubah jadi pekerjaan yang terukur.

**Saya kerjakan:**
- Inbox: TanStack Table, filter status/kategori/prioritas/tanggal, umur, pencarian, aksi massal
- Detail: isi + lampiran, panel pipeline 6 status dengan catatan wajib, catatan internal, teruskan ke unit
- Statistik: kartu KPI, tren bulanan, distribusi kategori/status, median waktu respon & selesai
- Ekspor CSV (tanpa PII untuk staff; dengan PII hanya super admin, tercatat di audit)
- Job penghapusan PII otomatis 12 bulan setelah selesai

**Anda siapkan:** daftar unit tujuan (fakultas/rektorat/BAAK/…), definisi SLA.

**Kriteria terima:** uji end-to-end 1 aspirasi melewati 6 status dan riwayatnya tampil di halaman lacak; transisi terlarang ditolak server; ekspor CSV terbuka benar di Excel; job retensi terbukti menghapus kolom PII.

**Estimasi:** 6 hari.

---

### Tahap 9 — Pengerasan & Kualitas
**Tujuan:** aman, cepat, dan bisa dipakai semua orang.

**Saya kerjakan:**
- Security headers (CSP, HSTS, dll), audit dependensi, uji IDOR & eskalasi peran
- Uji RLS tiap tabel dengan anon key & tiap peran
- Aksesibilitas: keyboard, focus, `aria-live`, kontras, uji screen reader dasar
- SEO: metadata, sitemap, robots, OpenGraph, structured data
- Performa: audit Lighthouse, optimasi gambar/font, ukuran bundle
- Backup `pg_dump` mingguan via GitHub Actions + cron anti-pause Supabase harian
- Monitoring uptime + error

**Kriteria terima:** Lighthouse mobile semua ≥ 90; `npm audit` tidak ada critical/high; checklist keamanan PRD §11.4 lulus semua; backup pertama berhasil diunduh dan bisa direstore ke project staging.

**Estimasi:** 4 hari.

---

### Tahap 10 — Rilis, UAT & Serah Terima
**Tujuan:** situs hidup di domain sendiri dan pengurus bisa mengoperasikannya.

**Saya kerjakan:**
- Domain DomaiNesia → nameserver Vercel, HTTPS, redirect `www`
- Seed data produksi (profil, anggota, beasiswa, event)
- UAT terstruktur: 5 penguji (1 per peran + 1 mahasiswa) dengan skenario tertulis
- Perbaikan temuan UAT
- `docs/HANDOVER.md`: cara menambah beasiswa/event, menangani aspirasi, memulihkan akun, merotasi kunci, restore backup
- Rekaman singkat (video/loom) alur admin

**Anda siapkan:** domain, daftar penguji.

**Kriteria terima:** domain aktif HTTPS; semua skenario UAT lulus; 4 admin bisa login dan menyelesaikan satu tugas nyata masing-masing tanpa dibantu; handover dibaca dan dipahami pengurus lain.

**Estimasi:** 3 hari.

---

## 4. Protokol Perubahan

Setiap tahap berjalan seperti ini:

1. **Spesifikasi** — saya konfirmasi 3–5 poin kunci tahap itu (bukan seluruh PRD).
2. **Eksekusi** — saya bangun, lalu uji sendiri (build + browser nyata via Playwright).
3. **Review Anda** — Anda lihat preview, beri catatan.
4. **Revisi** — saya perbaiki (maks 2 putaran per tahap).
5. **Kunci** — tahap ditandai selesai; perubahan setelahnya masuk "backlog perubahan" dan dikerjakan di tahap yang relevan, bukan dibongkar ulang.

Perubahan besar di tengah jalan (contoh: "aspirasi perlu login mahasiswa") **tidak** disisipkan diam-diam — saya tulis dampaknya (waktu, risiko, apa yang tertunda) lalu Anda putuskan.

**Log perubahan** dicatat di `docs/CHANGELOG.md` dengan format: tanggal, tahap, apa yang berubah, alasan.

---

## 5. Jadwal Ringkas

| Minggu | Tahap | Hasil yang bisa dilihat |
|---|---|---|
| 1 | 1 | Repo jalan, preview URL hidup |
| 1–2 | 2 | Katalog komponen & shell navigasi |
| 2–3 | 3 | Halaman Profil lengkap |
| 3 | 4 | Login admin + 4 peran terkunci |
| 4 | 5 | Beasiswara publik + admin |
| 4–5 | 6 | Info Event publik + admin |
| 5–6 | 7 | Formulir + lacak aspirasi |
| 6–7 | 8 | Inbox, pipeline, statistik |
| 7–8 | 9 | Aman, cepat, ter-backup |
| 8 | 10 | Domain aktif + handover |

Estimasi ini mengasumsikan Anda merespons review dalam 1–2 hari. Bila aset (logo/foto/teks) terlambat, tahap yang bergantung padanya digeser, bukan dikerjakan dengan data palsu.

---

## 6. Aturan Kredensial & Keamanan Operasional

1. Kunci hanya di `.env.local` (lokal) dan Environment Variables Vercel (produksi).
2. **Jangan kirim kunci lewat chat, screenshot, atau dokumen.** Bila terlanjur: rotasi segera.
3. `SUPABASE_SERVICE_ROLE_KEY` hanya dipakai di server; tidak pernah di komponen client (`NEXT_PUBLIC_*`).
4. Akses dashboard Supabase & Vercel: minimal 2 orang (Anda + 1 pengurus).
5. Bila admin keluar dari kepengurusan: nonaktifkan akunnya di hari yang sama, jangan tunggu akhir periode.
6. Simpan kredensial organisasi di password manager bersama (Bitwarden free), bukan di grup WhatsApp.

---

## 7. Yang Tidak Saya Kerjakan Tanpa Persetujuan Anda

- Membeli domain atau layanan berbayar.
- Mengubah pengaturan akun Supabase/Vercel/Cloudflare Anda.
- Menghapus data produksi.
- Mengirim email ke pihak luar atas nama organisasi.
- Mempublikasikan situs ke domain publik sebelum UAT lulus.