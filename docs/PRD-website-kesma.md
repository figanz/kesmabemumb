# PRD — Website Departemen Kesejahteraan Mahasiswa (KESMA)

| Field | Isi |
|---|---|
| Versi | 1.0 (Draft untuk review) |
| Tanggal | 29 November 2026 |
| Pemilik Produk | Luthfi — Staff Departemen Kesejahteraan Mahasiswa (BEM) |
| Status | Menunggu persetujuan pengurus |
| Target rilis | 6 minggu (part-time) |

---

## 1. Ringkasan Eksekutif

Website publik + panel admin untuk Departemen Kesejahteraan Mahasiswa. Empat wajah publik: **Profil**, **Aspirasi**, **Beasiswara**, **Info Event**. Empat peran admin dengan hak akses terpisah: Staff Aspirasi, Staff Beasiswara, Staff Info Event, dan Super Admin.

Inti nilai: aspirasi mahasiswa masuk lewat satu kanal yang tercatat dan bisa dilacak, lalu ditindaklanjuti lewat **Kesma Peduli**; informasi beasiswa dan event dikelola real-time tanpa perlu menyentuh kode.

Semua berjalan di **Rp0 biaya infrastruktur** (Vercel Hobby + Supabase Free), ditambah domain berbayar dari DomaiNesia.

---

## 2. Latar Belakang & Masalah

Kondisi saat ini (asumsi, dikonfirmasi saat kickoff):
- Pengaduan mahasiswa masuk lewat DM Instagram/WhatsApp pribadi pengurus → tidak tercatat, mudah hilang, tidak ada bukti tindak lanjut.
- Info beasiswa tersebar di story/feed, cepat tenggelam, tidak seragam formatnya.
- Info event tersebar di banyak akun, sulit dicari lagi setelah lewat.
- Tidak ada satu tempat yang menjelaskan siapa departemen ini dan apa yang dikerjakan.

Akibatnya: aspirasi tidak terukur, beasiswa terlambat diketahui, dan kerja departemen tidak terlihat.

---

## 3. Tujuan & Metrik Keberhasilan

| Tujuan | Metrik | Target 3 bulan |
|---|---|---|
| Aspirasi tercatat | Jumlah aspirasi masuk | ≥ 40 |
| Aspirasi ditindaklanjuti | % aspirasi berstatus `ditindaklanjuti` atau `selesai` | ≥ 70% |
| Kecepatan respon | Median waktu `baru` → `diverifikasi` | ≤ 3 hari kerja |
| Info beasiswa terpakai | Klik `Daftar` pada halaman beasiswa | ≥ 300 |
| Info event terpakai | Klik `Daftar/Lihat detail` event | ≥ 500 |
| Kualitas situs | Lighthouse mobile (Performance/A11y/SEO/Best-practices) | ≥ 90 semua |

---

## 4. Definisi & Istilah

Istilah ini harus konsisten di seluruh UI, dokumen, dan kode — jangan dicampur.

- **Aspirasi** — kanal/wadah masuknya pengaduan mahasiswa. Ini nama **halaman dan formulir**.
- **Kesma Peduli** — **tindakan** menindaklanjuti aspirasi. Di sistem ini bukan modul terpisah, melainkan **tahap status + log tindak lanjut** pada setiap aspirasi. Program kerja ini ditampilkan di halaman Profil sebagai penjelasan.
- **Beasiswara** — nama halaman informasi beasiswa (bukan "Beasiswa" saja) agar konsisten dengan nama program kerja.
- **Info Event** — halaman informasi kegiatan.
- **Kode Tiket** — identitas aspirasi yang diberikan ke pelapor, format `KSM-YYYY-NNNNNN` (contoh: `KSM-2026-000142`).

---

## 5. Pengguna & Peran

### 5.1 Publik (tanpa akun)
Mahasiswa aktif yang ingin melihat profil departemen, mengirim aspirasi, mencari beasiswa, atau melihat event. **Tidak perlu registrasi.**

### 5.2 Admin (akun dibuat manual oleh Super Admin)

| Peran | Deskripsi | Cakupan |
|---|---|---|
| `staff_aspirasi` | Mengelola pengaduan yang masuk, memverifikasi, meneruskan ke Kesma Peduli, mencatat tindak lanjut, membaca statistik | Modul Aspirasi |
| `staff_beasiswa` | Mengisi & memperbarui info beasiswa secara real-time | Modul Beasiswara |
| `staff_event` | Mengirim & memperbarui info event secara real-time | Modul Info Event |
| `super_admin` | Akses penuh: semua modul + manajemen pengguna + Profil + audit log + pengaturan | Semua |

Aturan keras:
- **Tidak ada pendaftaran publik.** Akun hanya dibuat Super Admin lewat undangan email.
- Satu akun = satu peran (tidak ada multi-peran di v1, untuk kesederhanaan audit).
- Super Admin wajib mengaktifkan **MFA (TOTP)** — Supabase Auth mendukung ini di free tier.

---

## 6. Ruang Lingkup

### 6.1 In scope (v1)
1. Halaman Profil (deskripsi departemen, struktur, foto anggota, kontak, program kerja).
2. Halaman Aspirasi: formulir pengaduan multi-langkah + pelacakan status via kode tiket.
3. Halaman Beasiswara: daftar + detail beasiswa, filter status/deadline, pencarian.
4. Halaman Info Event: daftar + detail event, filter mendatang/lewat, ekspor kalender.
5. Panel admin 4 peran dengan RBAC ketat.
6. Pipeline aspirasi + statistik (agregat, bukan daftar publik).
7. Audit log aksi admin.
8. SEO, aksesibilitas WCAG 2.1 AA, responsif mobile-first.

### 6.2 Out of scope (v1) — jangan dikerjakan sekarang
- Login/akun untuk mahasiswa.
- Menampilkan **daftar/isi aspirasi secara publik** (alasan: privasi + risiko reputasi). Publik hanya melihat statistik agregat.
- Komentar publik, sistem like, "dinding aspirasi".
- Notifikasi WhatsApp/email otomatis ke pelapor (v2, butuh biaya/kuota).
- Pendaftaran event di dalam sistem (v1 memakai tautan eksternal / Google Form).
- Multi-departemen / multi-kabinet.
- Aplikasi mobile.

---

## 7. Arsitektur & Stack

### 7.1 Stack yang direkomendasikan
| Lapisan | Pilihan | Alasan |
|---|---|---|
| Framework | **Next.js 15 (App Router) + TypeScript** | Server Components mengurangi JS, Server Actions memudahkan mutasi aman, dukungan Vercel native |
| Styling | **Tailwind CSS v4 + shadcn/ui** | Cepat, konsisten, mudah dirawat pengurus berikutnya |
| Validasi | **Zod** + React Hook Form | Satu skema dipakai di client & server (validasi server tetap wajib) |
| Database & Auth | **Supabase** (Postgres + Auth + Storage) | Free tier cukup, RLS untuk keamanan baris, tanpa server sendiri |
| Hosting | **Vercel Hobby** | Gratis, non-komersial (BEM = non-komersial, aman) |
| Domain | **DomaiNesia** → diarahkan ke Vercel | Registrar lokal, pembayaran mudah |
| Anti-spam | **Cloudflare Turnstile** | Gratis, tanpa CAPTCHA menyakitkan |
| Statistik chart | **Recharts** | Ringan, cukup untuk dashboard |
| Tabel admin | **TanStack Table** | Sortir/filter/paginasi inbox aspirasi |
| Email transaksional (v1.1) | **Resend** free tier | Notifikasi ke pelapor bila mau |

### 7.2 Biaya

| Komponen | Biaya | Catatan |
|---|---|---|
| Vercel Hobby | **Rp0** | 100 GB fast data transfer, 1 juta edge request, 6.000 build minutes, 100 deploy/hari. **Hanya untuk non-komersial** |
| Supabase Free | **Rp0** | 500 MB database, 1 GB storage, 5 GB bandwidth, 50.000 MAU, maks 2 proyek aktif |
| Domain `.my.id` | ± **Rp9.900–35.000/tahun** | Promo DomaiNesia Rp9.900 tahun pertama |
| Domain `.id` | **Rp99.000** tahun pertama (registrasi 2 tahun), **Rp199.000** tahun kedua | Lebih formal, cocok untuk organisasi resmi |
| **Total tahun pertama** | **± Rp10.000 – Rp300.000** | Tergantung pilihan domain |

Rekomendasi: mulai `.my.id` (mis. `kesma-bem.my.id`), upgrade ke `.id` saat sudah stabil dan ada anggaran.

### 7.3 Diagram alur data

```
Mahasiswa (browser)
   │  form aspirasi (Turnstile)
   ▼
Next.js Server Action (Vercel)  ──validasi Zod──► Supabase (Postgres, service role, RLS)
   │                                                    │
   ├── kirim kode tiket ────────────────────────────────┤
   ▼                                                    ▼
Halaman lacak status                          Storage privat (lampiran, signed URL 5 menit)
                                                        │
Admin (login Supabase Auth + MFA) ── RBAC ──► Panel admin (inbox, CRUD, statistik)
```

### 7.4 Peta situs

```
/                        Beranda (highlight: aspirasi terbaru? bukan — ringkasan + CTA)
/profil                  Profil departemen
/aspirasi                Formulir pengaduan
/aspirasi/lacak          Lacak status via kode tiket (form + hasil)
/beasiswara              Daftar beasiswa
/beasiswara/[slug]       Detail beasiswa
/event                   Daftar event
/event/[slug]            Detail event
/kebijakan-privasi       Kebijakan privasi & penanganan data aspirasi
/admin/login             Login admin (tanpa signup)
/admin                   Dashboard (berbeda per peran)
/admin/aspirasi          Inbox aspirasi          [staff_aspirasi, super_admin]
/admin/aspirasi/[id]     Detail + pipeline + catatan
/admin/aspirasi/statistik Statistik & ekspor CSV
/admin/beasiswara        Kelola beasiswa         [staff_beasiswa, super_admin]
/admin/event             Kelola event            [staff_event, super_admin]
/admin/profil            Kelola profil & anggota [super_admin]
/admin/pengguna          Manajemen akun admin    [super_admin]
/admin/audit             Audit log               [super_admin]
```

---

## 8. Kebutuhan Fungsional

### 8.1 Beranda
- Hero singkat: nama departemen + kalimat nilai (mis. "Menyuarakan, menindaklanjuti, menyejahterakan").
- 4 kartu navigasi utama (Profil, Aspirasi, Beasiswara, Info Event).
- Sorotan 3 beasiswa dengan deadline terdekat + 3 event mendatang (ditarik otomatis dari data).
- CTA besar "Sampaikan Aspirasi" + penjelasan singkat alur (kirim → diverifikasi → Kesma Peduli → selesai).
- Statistik ringkas agregat: total aspirasi ditindaklanjuti, jumlah beasiswa aktif, event mendatang.
- Footer: kontak departemen, Instagram, kebijakan privasi.

**Kriteria terima:** semua angka di beranda berasal dari database (bukan hardcode); halaman tampil < 1,5 detik LCP di mobile 4G.

### 8.2 Profil
Konten (dikelola Super Admin):
- Deskripsi departemen (rich text terbatas: bold, list, link — tanpa HTML mentah).
- Visi & misi.
- Program kerja: Aspirasi, Kesma Peduli, Beasiswara, Info Event — masing-masing judul + penjelasan 1 paragraf + ikon.
- Struktur organisasi: Kepala Departemen → Sekretaris/Bendahara (bila ada) → Staff. Tampilan bagan sederhana (kartu bertingkat, bukan gambar statis agar bisa diubah tanpa desain ulang).
- Daftar anggota: foto (rasio 1:1, wajib crop), nama, jabatan, divisi/tugas, urutan tampil, periode kepengurusan, tautan LinkedIn/IG opsional.
- Kontak & jam layanan (email departemen, IG, ruang/sekretariat, jam konsultasi).

Aturan: NIM, nomor HP pribadi anggota **tidak ditampilkan** (privasi).

**Kriteria terima:** Super Admin bisa menambah/mengubah/menghapus anggota tanpa deploy; foto dioptimalkan otomatis (WebP, < 200 KB per foto).

### 8.3 Aspirasi (publik)

**Formulir — 4 langkah, dengan progres yang terlihat:**

Langkah 1 — Kategori
- Akademik & perkuliahan
- Fasilitas kampus (gedung, lab, wifi, parkir, kantin)
- Kesejahteraan mahasiswa (biaya, kesehatan, asrama/kos, beasiswa)
- Layanan administrasi (BAAK, perpustakaan, keuangan)
- Lainnya (wajib isi keterangan)

Langkah 2 — Isi pengaduan
| Field | Wajib | Aturan |
|---|---|---|
| Judul ringkas | ya | 10–120 karakter |
| Deskripsi kronologi | ya | 50–3.000 karakter, penghitung karakter |
| Lokasi/unit terkait | ya | teks bebas 5–120 karakter |
| Tanggal kejadian | tidak | tidak boleh di masa depan |
| Dampak yang dirasakan | ya | pilihan: rendah / sedang / tinggi / kritis |
| Lampiran bukti | tidak | maks 5 file, masing-masing ≤ 5 MB, `jpg/png/pdf/heic` |
| Pernah dilaporkan ke pihak lain? | tidak | ya/tidak + keterangan |

Langkah 3 — Identitas (privasi)
- Pilihan: **Anonim** atau **Dengan identitas**.
- Bila beridentitas: nama (wajib), NIM (wajib, 8–12 digit, divalidasi format), email atau WhatsApp (wajib, salah satu).
- Bila anonim: **tidak ada** field identitas sama sekali yang dikirim; pelapor tetap dapat kode tiket untuk melacak.
- Penjelasan tertulis di layar: siapa yang bisa membaca, berapa lama disimpan, dan apa yang terjadi setelah laporan dikirim. Wajib disetujui via checkbox sebelum kirim.

Langkah 4 — Konfirmasi + Turnstile
- Ringkasan isi untuk ditinjau.
- Tombol "Kirim aspirasi".

**Setelah kirim:**
- Layar sukses menampilkan **kode tiket** besar, tombol salin, dan peringatan "simpan kode ini — tidak bisa dipulihkan otomatis".
- Status awal `baru`.

**Halaman lacak (`/aspirasi/lacak`):** input kode tiket (dan opsional email/nama belakang untuk verifikasi kepemilikan). Menampilkan:
- Status saat ini + timeline riwayat status dengan tanggal.
- Ringkasan tindak lanjut **publik** dari Kesma Peduli (hasil penulisan `public_note` oleh staff).
- **Tidak** menampilkan catatan internal, nama staff, atau data pribadi pelapor lain.

**Batas anti-penyalahgunaan:**
- Rate limit: maks 5 kiriman / IP / jam, dan 20 / IP / hari. (Untuk anonim: berbasis IP + Turnstile.)
- Isi yang terdeteksi spam (tautan > 3, huruf kapital berlebihan, konten identik berulang) masuk status `baru` dengan bendera `needs_review`, bukan langsung ditolak.
- Moderasi: staff bisa menutup dengan alasan `duplikat`, `di luar kewenangan`, `spam`, `tidak jelas`.

**Kebijakan retensi:** data identitas pelapor (nama, NIM, kontak) dihapus otomatis **12 bulan** setelah status `selesai`/`ditutup`. Isi pengaduan yang sudah dianonimkan dan statistik tetap disimpan untuk arsip departemen.

### 8.4 Beasiswara
**Daftar:**
- Kartu: nama beasiswa, penyelenggara, badge kategori (Internal Kampus / Eksternal / Pemerintah / Swasta), nominal (bila ada), deadline, sisa hari.
- Filter: kategori, status (Buka Sekarang / Akan Datang / Ditutup), rentang deadline.
- Pencarian: nama beasiswa & penyelenggara (full-text).
- Sortir: deadline terdekat (default), terbaru dipublikasikan.
- Status dihitung otomatis dari tanggal (`open_at` ≤ sekarang ≤ `deadline_at`), **bukan** diisi manual.

**Detail:**
- Deskripsi lengkap, persyaratan (list), benefit (list), nominal, timeline penting, cara mendaftar (langkah), tautan resmi pendaftaran, kontak panitia, lampiran panduan PDF.
- Tombol "Simpan ke kalender" (file .ics berisi deadline) dan "Bagikan".
- Blok "Beasiswa lain dengan deadline terdekat" di bawah.

**Admin (staff_beasiswa):**
- CRUD penuh, status `draft` → `published` → `archived`.
- Publish dapat dijadwalkan (`published_at` di masa depan).
- Preview sebelum publish.
- Banner otomatis "Baru diperbarui" bila `updated_at` < 3 hari.

**Kriteria terima:** staff bisa mempublikasikan beasiswa baru dan melihatnya muncul di situs dalam < 5 detik tanpa deploy; tidak ada beasiswa kedaluwarsa yang masih tampil di bagian "Buka Sekarang".

### 8.5 Info Event
**Daftar:**
- Kartu: poster (rasio 4:5), judul, tanggal & waktu, lokasi, mode (Offline/Online/Hybrid), penyelenggara.
- Tab: **Mendatang** (default) / **Sudah lewat**.
- Filter: bulan, mode, kategori (seminar, workshop, lomba, sosial, lainnya).

**Detail:**
- Poster besar, deskripsi, agenda/rangka acara, narasumber, waktu mulai–selesai (zona WIB eksplisit), lokasi + tautan peta, tautan pendaftaran/RSVP eksternal, kontak narahubung, kapasitas (opsional), status (Buka / Penuh / Ditutup).
- Tombol "Tambahkan ke kalender" (.ics) dan "Bagikan".

**Admin (staff_event):** CRUD, draft/publish, duplikat event (untuk event berulang), arsip otomatis event > 30 hari setelah selesai.

**Kriteria terima:** event yang sudah lewat otomatis pindah ke tab "Sudah lewat" tanpa intervensi manual.

### 8.6 Panel Admin — umum
- Login: email + password (Supabase Auth), tanpa halaman signup. Lupa password → reset via email.
- MFA TOTP wajib untuk `super_admin`, opsional tapi dianjurkan untuk staff.
- Sesi: cookie httpOnly + secure + sameSite=lax, kedaluwarsa 12 jam idle / 7 hari absolut.
- Setiap halaman admin memeriksa peran di **server** (bukan hanya menyembunyikan menu).
- Dashboard berbeda per peran: hanya menampilkan modul yang boleh diakses.
- Semua aksi mutasi tercatat di `audit_logs` (siapa, apa, kapan, nilai sebelum/sesudah untuk field penting).

### 8.7 Modul Aspirasi (staff_aspirasi)

**Inbox:**
- Kolom: kode tiket, kategori, judul, tanggal masuk, status, prioritas, umur (hari), penanggung jawab.
- Filter: status, kategori, prioritas, rentang tanggal, sumber (anonim/beridentitas).
- Pencarian judul/deskripsi.
- Aksi massal: ubah status, tetapkan penanggung jawab.
- Default sortir: `baru` terlebih dahulu, lalu umur terlama.

**Detail aspirasi:**
- Semua isi pengaduan + lampiran (preview gambar, PDF di tab baru via signed URL).
- Data pelapor hanya terlihat oleh `staff_aspirasi` dan `super_admin` — dan **hanya bila tidak anonim**.
- Panel pipeline: tombol ubah status dengan **catatan wajib** setiap perubahan.
- Panel "Tindak lanjut Kesma Peduli": daftar `aspiration_updates` (tanggal, status, catatan publik, catatan internal).
- Panel catatan internal (tidak pernah tampil ke publik).
- Tombol: teruskan ke unit terkait (pilih unit dari daftar), tandai selesai, tutup dengan alasan.

**Pipeline status (state machine):**

```
baru ──► diverifikasi ──► diteruskan ──► ditindaklanjuti ──► selesai
  │            │                │                │
  └────────────┴────────────────┴────────────────┴──► ditutup (wajib alasan)
```

| Status | Arti | Siapa yang mengubah |
|---|---|---|
| `baru` | Masuk, belum dibaca | sistem |
| `diverifikasi` | Sudah diperiksa, valid & dalam kewenangan | staff_aspirasi |
| `diteruskan` | Diteruskan ke unit/fakultas/rektorat terkait | staff_aspirasi |
| `ditindaklanjuti` | Kesma Peduli sedang/sudah mengambil tindakan | staff_aspirasi |
| `selesai` | Tuntas, ada hasil | staff_aspirasi |
| `ditutup` | Tidak dilanjutkan (duplikat/spam/di luar kewenangan/tidak jelas) | staff_aspirasi |

Transisi mundur diperbolehkan hanya `ditindaklanjuti → diteruskan` dengan catatan alasan. Semua transisi tercatat.

**Statistik:**
- Kartu: total masuk, per status, median waktu respon awal, median waktu penyelesaian, % anonim.
- Grafik: tren bulanan (masuk vs selesai), distribusi kategori (bar), distribusi status (donut), top 5 unit/isu terbanyak.
- Filter periode (7/30/90 hari, semester, kustom).
- Ekspor CSV (kolom tanpa data pribadi kecuali diminta Super Admin; ekspor PII tercatat di audit log).
- **Tidak ada** daftar isi aspirasi di halaman publik — hanya angka agregat.

### 8.8 Modul Beasiswara (staff_beasiswa)
- Tabel: nama, penyelenggara, kategori, deadline, status, terakhir diubah, penulis.
- Form dengan validasi: `deadline_at` > `open_at`, URL pendaftaran harus http(s), PDF ≤ 10 MB.
- Aksi: simpan draft, preview, publish, jadwalkan, arsipkan, duplikat.
- Peringatan otomatis di dashboard: beasiswa yang deadlinenya < 7 hari dan masih `published`.

### 8.9 Modul Info Event (staff_event)
- Sama polanya dengan Beasiswara, beda field (lihat 8.5).
- Peringatan: event yang mulai < 3 hari tapi belum punya tautan pendaftaran (bila mode pendaftaran = eksternal).

### 8.10 Super Admin
- **Manajemen pengguna:** undang admin (email + peran), nonaktifkan, reset password paksa, lihat login terakhir. Tidak bisa menghapus akun sendiri.
- **Profil:** kelola deskripsi departemen, visi/misi, program kerja, struktur, anggota, kontak.
- **Pengaturan:** nama situs, kontak, tautan sosial, periode kepengurusan aktif, teks kebijakan privasi, toggle modul (mis. sembunyikan Aspirasi saat libur).
- **Audit log:** tabel filterable (aktor, aksi, entitas, tanggal), retensi 12 bulan.
- **Ekspor data:** unduh CSV aspirasi (termasuk PII bila diaktifkan) dan backup metadata.

---

## 9. Matriks Hak Akses (RBAC)

| Kemampuan | staff_aspirasi | staff_beasiswa | staff_event | super_admin |
|---|---|---|---|---|
| Lihat dashboard | ✅ (ringkas) | ✅ (ringkas) | ✅ (ringkas) | ✅ (penuh) |
| Lihat isi aspirasi + PII pelapor | ✅ | ❌ | ❌ | ✅ |
| Ubah status aspirasi | ✅ | ❌ | ❌ | ✅ |
| Tulis catatan internal | ✅ | ❌ | ❌ | ✅ |
| Lihat statistik aspirasi | ✅ | ❌ | ❌ | ✅ |
| Ekspor CSV aspirasi | ✅ (tanpa PII) | ❌ | ❌ | ✅ (dengan PII, tercatat) |
| CRUD beasiswa | ❌ | ✅ | ❌ | ✅ |
| CRUD event | ❌ | ❌ | ✅ | ✅ |
| CRUD profil & anggota | ❌ | ❌ | ❌ | ✅ |
| Manajemen pengguna admin | ❌ | ❌ | ❌ | ✅ |
| Lihat audit log | ❌ | ❌ | ❌ | ✅ |
| Ubah pengaturan situs | ❌ | ❌ | ❌ | ✅ |

Penegakan: **Row Level Security di Supabase** + pemeriksaan peran di server action. Menu yang disembunyikan di UI bukan kontrol keamanan.

---

## 10. Model Data (ringkas)

```sql
-- Peran & pengguna
profiles(id uuid pk → auth.users, full_name text, role app_role, is_active bool,
         last_login_at timestamptz, created_at, created_by uuid)
-- app_role: staff_aspirasi | staff_beasiswa | staff_event | super_admin

-- Profil departemen (singleton)
department_profile(id int pk default 1, description text, vision text, missions text[],
                   contact_email text, instagram text, service_hours text,
                   hero_image_path text, period_label text, updated_at, updated_by)

members(id uuid pk, name text, position text, division text, photo_path text,
        order_index int, period_label text, is_active bool, linkedin_url text, ig_url text)

programs(id uuid pk, code text, title text, description text, icon text, order_index int)

-- Aspirasi
aspirations(id uuid pk, ticket_code text unique, category aspiration_category,
            title text, description text, location text, incident_date date,
            impact impact_level, reported_elsewhere bool, elsewhere_note text,
            is_anonymous bool, reporter_name text, reporter_nim text,
            reporter_email text, reporter_phone text,
            status aspiration_status default 'baru', priority priority_level default 'sedang',
            assigned_to uuid → profiles, needs_review bool default false,
            forwarded_to text, resolved_at timestamptz, closed_reason close_reason,
            pii_deleted_at timestamptz, created_at, updated_at)

aspiration_attachments(id uuid pk, aspiration_id uuid, storage_path text,
                       mime text, size_bytes int, created_at)

aspiration_updates(id uuid pk, aspiration_id uuid, status_from aspiration_status,
                   status_to aspiration_status, public_note text, is_public bool default true,
                   created_by uuid, created_at)   -- ini rekam jejak Kesma Peduli

aspiration_notes(id uuid pk, aspiration_id uuid, author_id uuid, body text, created_at)

-- Konten
scholarships(id uuid pk, slug text unique, name text, organizer text, category scholar_category,
             description text, requirements text[], benefits text[], amount_label text,
             open_at timestamptz, deadline_at timestamptz, apply_url text, contact text,
             guide_path text, is_featured bool, status content_status default 'draft',
             published_at timestamptz, created_by uuid, updated_at)

events(id uuid pk, slug text unique, title text, description text, agenda text,
       mode event_mode, location_name text, location_address text, maps_url text,
       starts_at timestamptz, ends_at timestamptz, organizer text, poster_path text,
       register_url text, capacity int, is_featured bool,
       status content_status default 'draft', published_at timestamptz,
       created_by uuid, updated_at)

-- Operasional
audit_logs(id uuid pk, actor_id uuid, action text, entity text, entity_id text,
           diff jsonb, ip_hash text, user_agent text, created_at)
settings(key text pk, value jsonb, updated_by uuid, updated_at)
```

View bantu: `v_aspiration_stats` (agregat harian/bulanan), `v_scholarships_active`, `v_events_upcoming`.

---

## 11. Kebutuhan Non-Fungsional

### 11.1 Performa
- LCP < 2,5 detik (mobile 4G), CLS < 0,1, INP < 200 ms.
- Gambar: `next/image`, WebP/AVIF, lazy loading, ukuran responsif.
- Halaman publik memakai ISR/revalidate 60 detik; panel admin selalu dinamis.
- Tanpa library animasi berat. Animasi hanya CSS/View Transitions.

### 11.2 Aksesibilitas (WCAG 2.1 AA)
- Kontras ≥ 4.5:1 untuk teks normal.
- Semua field punya label, error diumumkan `aria-live`.
- Navigasi keyboard penuh; focus ring terlihat.
- Formulir aspirasi bisa diselesaikan tanpa mouse.
- Bahasa dokumen `lang="id"`.

### 11.3 SEO
- Metadata per halaman, OpenGraph, sitemap.xml, robots.txt (blokir `/admin`).
- Structured data: `Organization` (profil), `Event` (event), `Scholarship` tidak ada di schema.org → pakai `Article`/`WebPage` untuk detail beasiswa.
- URL bersih berbasis slug, tanpa query panjang.

### 11.4 Keamanan (wajib, bukan opsional)
- **RLS aktif di semua tabel.** Tabel aspirasi: `select` hanya untuk peran staff terkait; **tidak ada akses anon sama sekali**. Insert hanya lewat server action dengan service role setelah validasi.
- Lampiran di bucket **privat**; akses via signed URL berumur 5 menit.
- Validasi ganda: Zod di client + server action. Server tidak percaya client.
- Sanitasi HTML pada field rich text (allowlist tag).
- Header keamanan: CSP, HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`.
- Rate limit di `/aspirasi` dan `/admin/login` (10 percobaan / 15 menit untuk login).
- Turnstile pada form aspirasi dan login.
- Tidak ada secret di repo; semua di environment variables Vercel.
- Error ke pengguna bersifat generik; detail hanya di log server.
- Audit log untuk semua mutasi admin.
- `npm audit` dijalankan di CI; blokir deploy bila ada critical/high yang reachable.

### 11.5 Privasi
- Klasifikasi data: publik (konten), internal (statistik), PII (identitas pelapor), sensitif (isi pengaduan kesehatan/keuangan).
- Minimisasi: form anonim benar-benar tanpa field identitas.
- Retensi PII 12 bulan setelah selesai; job penghapusan otomatis.
- Halaman `/kebijakan-privasi`: apa yang dikumpulkan, siapa yang bisa lihat, berapa lama, cara meminta penghapusan.
- Analytics tanpa cookie pihak ketiga (Vercel Analytics atau Umami self-host) — jangan pasang GA4 dengan PII.

### 11.6 Keandalan & Backup
- Backup `pg_dump` mingguan via GitHub Actions → artifact privat 90 hari.
- Monitoring uptime gratis (UptimeRobot/Better Stack free) untuk `/` dan `/admin/login`.
- Error tracking: Vercel logs + Sentry free tier (opsional).

---

## 12. Batasan Free Tier & Mitigasi

| Batas | Risiko | Mitigasi |
|---|---|---|
| Supabase **pause setelah 7 hari tanpa aktivitas** | Situs error saat libur semester | GitHub Actions cron harian: `SELECT 1` ke tabel `settings` (gratis, tanpa Vercel Cron yang dibatasi di Hobby) |
| Database 500 MB | Penuh bila lampiran disimpan di DB | Lampiran **hanya** di Storage (bukan base64 di DB); teks pengaduan kecil (~2 KB/orang) |
| Storage 1 GB | Foto anggota + poster event | Kompres ke WebP < 200 KB; lampiran cap 5 MB; arsipkan poster lama > 1 tahun |
| Bandwidth 5 GB/bulan (Supabase) | Banyak download PDF | File besar diarahkan ke Google Drive publik, bukan Storage |
| Vercel 100 GB transfer | Trafik viral event besar | Gambar teroptimasi, cache statis, jangan autoplay video |
| Vercel Hobby **non-komersial** | Bila ada sponsor/penjualan → melanggar ToS | Catat: situs ini nirlaba. Bila ada monetisasi → pindah Pro ($20/bln) |
| 2 proyek Supabase aktif | Konflik dengan proyek lain | Satu proyek untuk produksi, satu untuk staging; hapus proyek coba-coba |
| 50.000 MAU (Auth) | Tidak relevan (admin < 10) | — |

---

## 13. Milestone

| Tahap | Durasi | Keluaran | Definition of done |
|---|---|---|---|
| **M0 — Fondasi** | 1 minggu | Repo, Next.js + Tailwind + shadcn, Supabase project, skema + RLS, design token, CI (lint/typecheck/audit) | `npm run build` hijau, RLS test lulus |
| **M1 — Publik baca + admin konten** | 2 minggu | Profil, Beasiswara, Info Event (publik) + panel CRUD 2 staff + auth + RBAC | Staff bisa publish beasiswa & event; tampil di situs < 5 detik |
| **M2 — Aspirasi** | 2 minggu | Form 4 langkah, kode tiket, lacak status, inbox, pipeline, catatan, statistik, CSV | Uji end-to-end: kirim → verifikasi → teruskan → tindak lanjut → selesai → pelapor lihat status |
| **M3 — Pengerasan & rilis** | 1 minggu | Audit keamanan, Lighthouse ≥ 90, a11y, SEO, backup cron, domain DomaiNesia → Vercel, UAT 5 pengguna | Domain aktif HTTPS, semua kriteria terima lulus |

**Total: ± 6 minggu** (part-time, satu orang + bantuan agent).

---

## 14. Risiko & Asumsi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Pengurus berganti, admin lama hilang akses | Situs tidak terkelola | Super Admin minimal 2 orang; dokumentasi handover; kredensial di password manager organisasi |
| Aspirasi berisi ujaran kebencian / doxxing | Risiko hukum & reputasi | Moderasi wajib sebelum tampil, publik tidak melihat isi, ToS di form |
| Data sensitif (kesehatan/keuangan) bocor | Serius | RLS ketat, bucket privat, akses terbatas, audit log, retensi 12 bulan |
| Hanya 1 orang paham kode | Bus factor | Dokumentasi `README` + `docs/`, kode sederhana, tanpa abstraksi berlebihan |
| Supabase free pause | Situs mati saat sepi | Cron ping harian + monitoring uptime |
| Deadline proker mepet | Fitur setengah jadi | Scope v1 dikunci; fitur v2 ditunda, bukan dipaksakan |

Asumsi:
- BEM tidak memonetisasi situs (syarat Vercel Hobby).
- Admin ≤ 10 orang, aspirasi ≤ 100/bulan → free tier cukup.
- Domain dibeli atas nama organisasi, akses DNS dipegang 2 orang.

---

## 15. Pertanyaan Terbuka (butuh jawaban sebelum M1)

1. **Daftar admin awal**: nama + email untuk 4 peran (minimal 1 tiap peran, super admin 2 orang).
2. **Apakah aspirasi anonim diperbolehkan?** Rekomendasi saya: ya, default anonim, karena mahasiswa sering takut. Konsekuensinya: tidak bisa menghubungi pelapor untuk klarifikasi — karena itu field "kontak opsional" tetap disediakan meski anonim.
3. **SLA respon**: target awal 3 hari kerja, selesai 14 hari kerja. Setuju?
4. **Siapa yang berwenang meneruskan** aspirasi ke rektorat/fakultas — staff atau harus Kepala Departemen?
5. **Domain**: `kesma-bem.my.id` (Rp9.900) atau `kesmabem.id` (Rp99.000)? Nama BEM/kampusnya belum disebut.
6. **Brand**: logo, warna, dan font resmi BEM ada? Kalau belum, saya buatkan arah visual dulu untuk disetujui.
7. **Jumlah anggota** departemen untuk halaman profil (dan siapa saja yang mau fotonya dipasang).
8. **Apakah pengaduan perlu tanda tangan/bukti identitas** untuk kategori tertentu (mis. dugaan pelanggaran)? Jika ya, alur berbeda dan lebih sensitif.

---

## 16. Lampiran

### 16.1 Format kode tiket
`KSM-{tahun}-{6 digit urut}` → contoh `KSM-2026-000142`. Dibuat dari sequence Postgres, bukan acak, agar mudah disebut di telepon.

### 16.2 Contoh kolom ekspor CSV aspirasi (tanpa PII)
`ticket_code, category, title, location, incident_date, impact, status, created_at, verified_at, resolved_at, days_to_resolve, forward_target, close_reason`

### 16.3 Referensi aturan internal
- OWASP Top 10 (2025) untuk kontrol keamanan.
- WCAG 2.1 AA untuk aksesibilitas.
- Kebijakan privasi mengacu UU PDP No. 27/2022 (Indonesia): tujuan, dasar pemrosesan, retensi, hak subjek data.