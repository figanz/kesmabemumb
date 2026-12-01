# Website KESMA — Departemen Kesejahteraan Mahasiswa

Situs publik + panel admin untuk program kerja Departemen Kesejahteraan Mahasiswa (BEM): Profil, Aspirasi (dengan tindak lanjut **Kesma Peduli**), Beasiswara, dan Info Event.

## Dokumen acuan

| Dokumen | Isi |
|---|---|
| [`docs/PRD-website-kesma.md`](docs/PRD-website-kesma.md) | Spesifikasi produk: fitur, peran, model data, keamanan |
| [`docs/RENCANA-KERJA.md`](docs/RENCANA-KERJA.md) | 10 tahap pengerjaan, kriteria terima, yang harus disiapkan |
| [`docs/DESIGN-DIRECTION.md`](docs/DESIGN-DIRECTION.md) | Arah visual, token warna, aturan komponen |

## Stack

- Next.js 16 (App Router) + TypeScript + React 19
- Tailwind CSS 4
- Supabase (Postgres, Auth, Storage) — menyusul Tahap 4–5
- Vercel (hosting), DomaiNesia (domain)

## Menjalankan lokal

```bash
npm install
cp .env.example .env.local   # lalu isi nilainya
npm run dev                  # http://localhost:3000
```

Perintah lain:

```bash
npm run lint        # ESLint
npm run typecheck   # tsc --noEmit
npm run build       # build produksi
```

## Konfigurasi rahasia

Semua kunci berada di `.env.local` (tidak di-commit) dan di Environment Variables Vercel.
`SUPABASE_SERVICE_ROLE_KEY` dan `SUPABASE_DB_URL` bersifat rahasia — jangan pernah dipakai di komponen client dan jangan dikirim lewat chat.

## Struktur

```
src/app/(public)/   halaman publik  (beranda, profil, aspirasi, beasiswara, event)
src/app/admin/      panel admin     (login, lalu modul per peran)
src/app/api/        route handler   (Turnstile, cron)
docs/               PRD, rencana kerja, arah visual
```

## Status

Tahap 1 selesai — kerangka proyek, rute placeholder, CI, konfigurasi environment.