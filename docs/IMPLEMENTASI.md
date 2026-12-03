# Struktur Implementasi — Website KESMA

Dokumen ini menerjemahkan `PRD-website-kesma.md` + `RENCANA-KERJA.md` + `DESIGN-DIRECTION.md` menjadi **urutan eksekusi yang bisa dikerjakan satu per satu**. Satu langkah = satu hasil yang bisa dilihat di browser. Tidak ada langkah yang "selesai di kepala".

Arah visual dikunci: **Arah A — "Surat Mahasiswa" (Lo-Fi)**. Semua langkah di bawah mengikuti token di `DESIGN-DIRECTION.md` §2.2–2.8.

---

## 0. Aturan main

1. **Satu langkah, satu kiriman.** Selesai → build hijau → screenshot/preview → review → kunci → lanjut.
2. **Tampilan dulu, data belakangan.** Semua halaman publik dibangun dengan konten statis/nyata lebih dulu, baru disambungkan ke Supabase. Ini supaya desain tidak menunggu backend dan backend tidak menebak bentuk data.
3. **Tidak ada data palsu.** Slot yang belum ada datanya tampil sebagai empty state jujur, bukan angka karangan.
4. **SEO dan keamanan bukan tahap akhir.** Keduanya melekat di setiap langkah (checklist di §3), bukan ditambal di akhir.
5. **Maks 2 putaran revisi per langkah.**

---

## 1. Urutan eksekusi

### FASE 1 — Fondasi visual (dikerjakan sekali, dipakai semua halaman)

| # | Langkah | Berkas utama | Kriteria terima |
|---|---|---|---|
| 1.1 | **Token Arah A** — kertas `#EDE4CF`, tinta `#14110C`, riso merah/biru, 3 family sistem, radius 2px, tanpa blur | `src/app/globals.css` | Tidak ada satu pun nilai Arah B tersisa; kontras teks ≥ 4.5:1 |
| 1.2 | **Shell** — kop surat (garis ganda), nav + menu mobile, footer | `src/app/(public)/layout.tsx` | Nav bisa dioperasikan keyboard; aktif-state jelas; tidak ada layout shift |
| 1.3 | **SEO dasar** — metadata per halaman, canonical, OG/Twitter, `sitemap.ts`, `robots.ts`, JSON-LD Organization | `layout.tsx`, `sitemap.ts`, `robots.ts`, `components/seo/` | Rich Results Test mengenali Organization; sitemap memuat semua rute publik |
| 1.4 | **Header keamanan** — CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame-ancestors | `next.config.ts` | `curl -I` menunjukkan semua header; tidak ada error CSP di console |

### FASE 2 — Halaman publik (satu per satu, sesuai permintaan)

| # | Langkah | Berkas | Isi | Kriteria terima |
|---|---|---|---|---|
| 2.1 | **Beranda** | `(public)/page.tsx` | Kop surat, 4 kartu program ber-selotip, papan pengumuman (empty state jujur), alur aspirasi 4 langkah, CTA tunggal | 360/768/1280 px rapi; LCP < 2.5s; JSON-LD WebSite |
| 2.2 | **Profil** | `(public)/profil/page.tsx` | Kop + stempel, deskripsi 2 kolom, visi/misi bernomor, bagan struktur garis, grid anggota (placeholder "FOTO", bukan wajah karangan) | Semua teks nyata; `next/image`; heading hierarkis h1→h2→h3 |
| 2.3 | **Beasiswara (publik)** | `(public)/beasiswara/page.tsx` | Daftar selebaran, badge sisa hari, stempel BUKA/TUTUP, filter baris teks | Sisa hari dihitung dari tanggal, bukan input; empty state saat kosong |
| 2.4 | **Info Event (publik)** | `(public)/event/page.tsx` | Grid poster 4:5, tab Mendatang/Arsip garis tebal, tanggal WIB eksplisit | Event lewat otomatis pindah tab; `time` dengan `dateTime` |
| 2.5 | **Kebijakan Privasi** | `(public)/kebijakan-privasi/page.tsx` | Draf kebijakan: data apa, berapa lama, hak pelapor | Wajib ditautkan dari form aspirasi sebelum kirim |
| 2.6 | **Aspirasi (form)** | `(public)/aspirasi/page.tsx` | Formulir 4 bagian `01/04`, kolom bergaris, Turnstile, persetujuan privasi | Validasi dua sisi; tanpa JS tetap terbaca; lolos uji keyboard penuh |
| 2.7 | **Lacak** | `(public)/aspirasi/lacak/page.tsx` | Input kode tiket, struk + perforasi, timeline stempel | Kode salah → pesan jelas; rate limit 10/jam per IP-hash |

### FASE 3 — Data & backend

| # | Langkah | Isi | Kriteria terima |
|---|---|---|---|
| 3.1 | **Skema Supabase + RLS** | `profiles`, `app_role`, `scholarships`, `events`, `aspirations`, `aspiration_updates`, `rate_limits`, `audit_logs` | Uji dengan anon key: tidak ada tabel yang bisa dibaca/ditulis di luar izin |
| 3.2 | **Sambung Beasiswa & Event** | Server component baca Supabase, ISR 60s | Publish → tampil < 5s; data kedaluwarsa tidak muncul di "Buka" |
| 3.3 | **API aspirasi** | Route handler: validasi Zod → Turnstile verify → rate limit → insert → kode tiket | Kiriman anonim tidak menyimpan identitas (dicek di DB); spam 5×/jam tertahan |
| 3.4 | **Auth + RBAC** | Login tanpa signup, reset, MFA super admin, middleware `/admin/*` | staff_beasiswa → `/admin/aspirasi` = 403 (bukan cuma menu disembunyikan) |
| 3.5 | **Admin beasiswa & event** | Tabel, form Zod, draft/publish/arsip, upload PDF ke bucket privat | Upload > 10 MB ditolak; signed URL 5 menit |
| 3.6 | **Admin aspirasi** | Inbox, pipeline 6 status, catatan wajib, statistik, ekspor CSV ber-audit | Transisi status terlarang ditolak server; ekspor PII hanya super admin |
| 3.7 | **Retensi PII** | Job hapus PII 12 bulan setelah selesai | Terbukti menghapus kolom, bukan cuma flag |

### FASE 4 — Pengerasan & rilis

| # | Langkah | Isi | Kriteria terima |
|---|---|---|---|
| 4.1 | **CSP nonce** | Pindah dari `unsafe-inline` ke nonce per-request via middleware | Tidak ada `unsafe-inline` di `script-src`; situs tetap render |
| 4.2 | **Audit** | `npm audit`, uji IDOR, uji eskalasi peran, uji RLS tiap tabel | 0 critical/high reachable |
| 4.3 | **A11y & performa** | Keyboard, `aria-live`, kontras, Lighthouse | Mobile Performance & Accessibility ≥ 90 |
| 4.4 | **Backup & monitoring** | `pg_dump` mingguan, cron anti-pause, uptime check | Restore ke staging berhasil |
| 4.5 | **Domain & handover** | DNS Vercel, HTTPS, `docs/HANDOVER.md` | UAT 5 penguji lulus |

---

## 2. Pemetaan ke rencana awal

| RENCANA-KERJA | Di dokumen ini |
|---|---|
| Tahap 1 — Penyiapan & fondasi | ✅ selesai (repo, CI, deploy) |
| Tahap 2 — Design system | Fase 1.1–1.2 |
| Tahap 3 — Profil | 2.2 |
| Tahap 4 — Auth & RBAC | 3.4 |
| Tahap 5 — Beasiswara | 2.3 (publik) + 3.2 + 3.5 |
| Tahap 6 — Info Event | 2.4 (publik) + 3.2 + 3.5 |
| Tahap 7 — Aspirasi publik | 2.5–2.7 + 3.1 + 3.3 |
| Tahap 8 — Aspirasi admin | 3.6–3.7 |
| Tahap 9 — Pengerasan | Fase 4.1–4.4 |
| Tahap 10 — Rilis | 4.5 |

Bedanya: tampilan publik dikerjakan berurutan penuh lebih dulu (Fase 2), karena itu yang bisa kamu lihat dan nilai. Backend menyusul per modul.

---

## 3. Checklist wajib per langkah

### SEO
- [ ] `export const metadata` unik per halaman: title ≤ 60 char, description 120–160 char
- [ ] `alternates.canonical` menunjuk URL absolut produksi
- [ ] Satu `<h1>` per halaman, hierarki heading tanpa lompatan
- [ ] OG + Twitter card; `openGraph.locale = id_ID`
- [ ] Teks penting ada di HTML server (bukan dirender JS)
- [ ] JSON-LD hanya untuk data yang benar-benar ada di halaman
- [ ] Tanggal pakai `<time dateTime>` + zona WIB eksplisit

### Keamanan
- [ ] Tidak ada `dangerouslySetInnerHTML` dengan data pengguna
- [ ] Semua input divalidasi skema di batas sistem (Zod), bukan hanya di client
- [ ] Kunci rahasia hanya di server; `NEXT_PUBLIC_*` hanya untuk nilai publik
- [ ] Error ke pengguna bersifat generik; detail ke log server
- [ ] Header keamanan tetap utuh setelah perubahan
- [ ] Tidak ada data pribadi yang tercetak di HTML publik atau log

### Desain (Arah A)
- [ ] Token sesuai `DESIGN-DIRECTION.md` §2.2 — tidak ada gradien, blur, glow, radius besar
- [ ] Maks 3 family font, semuanya sistem
- [ ] Rotasi hanya elemen dekoratif, maks 3°, tidak pada input/tabel/paragraf
- [ ] Tidak ada angka atau nama karangan untuk mengisi layar
- [ ] `prefers-reduced-motion` mematikan rotasi & hover effect

---

## 4. Status

| Langkah | Status |
|---|---|
| 1.1 Token Arah A | ⬜ |
| 1.2 Shell | ⬜ |
| 1.3 SEO dasar | ⬜ |
| 1.4 Header keamanan | ⬜ |
| 2.1 Beranda | ⬜ |
| 2.2 Profil | ⬜ |
| 2.3 Beasiswara | ⬜ |
| 2.4 Info Event | ⬜ |
| 2.5 Kebijakan Privasi | ⬜ |
| 2.6 Aspirasi | ⬜ |
| 2.7 Lacak | ⬜ |
| 3.1–3.7 Backend | ⬜ |
| 4.1–4.5 Pengerasan & rilis | ⬜ |
