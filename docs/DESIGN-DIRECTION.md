# Arah Visual — Website KESMA

Dokumen ini menjelaskan **satu arah visual yang dipegang penuh**, plus satu alternatif konservatif. Bukan moodboard: isinya token yang harus muncul di CSS, dan hal yang dilarang muncul.

---

## 1. Ringkasan keputusan

| | Arah A — **"Surat Mahasiswa"** (rekomendasi) | Arah B — "Institusi Bersih" (alternatif) |
|---|---|---|
| Teritori | Lo-Fi / zine kampus | Swiss / institusional |
| Kesan pertama | Kertas, stempel, fotokopi — seperti selebaran dan formulir yang benar-benar dipakai mahasiswa | Rapi, netral, seperti laporan resmi |
| Kekuatan | Tidak mungkin tertukar dengan situs BEM lain; sangat cocok dengan identitas "suara mahasiswa" | Aman, cepat, mudah dirawat |
| Kelemahan | Butuh disiplin agar tidak terlihat berantakan; form harus tetap terbaca jelas | Mudah terasa generik |

**Rekomendasi: Arah A.** Alasannya: departemen ini menjual kepercayaan pada kanal pengaduan. Bahasa visual "formulir dan stempel" justru menaikkan kredibilitas — pengaduan terasa seperti surat resmi yang tercatat, bukan DM yang hilang. Situs BEM umumnya memilih gradien ungu + ilustrasi 3D; arah ini sengaja tidak.

---

## 2. Arah A — "Surat Mahasiswa" (Lo-Fi)

### 2.1 Kenapa pairing ini, bukan yang aman

Situs organisasi mahasiswa biasanya memilih "modern bersih" (putih, biru, kartu rounded, ilustrasi isometrik) — hasilnya semua terlihat sama. Di sini kita ambil bahasa cetak kampus yang nyata: kertas buram, tinta dua warna, fotokopi halftone, stempel karet, formulir bergaris. Itu bukan dekorasi — itu metafora produknya: **pengaduan = surat; tindak lanjut = stempel; tiket = struk.**

### 2.2 Token (wajib persis ini)

| Token | Nilai | Catatan |
|---|---|---|
| `--surface` | `#EDE4CF` | Kertas (paper-yellow, bukan cream) |
| `--surface-alt` | `#E8E0C0` | Kertas lebih tua untuk blok alternatif |
| `--surface-card` | `#F4EDDD` | Kartu di atas kertas |
| `--ink` | `#14110C` | Hitam tinta (bukan #000) |
| `--ink-soft` | `#4A443A` | Teks sekunder |
| `--rule` | `#B9AD92` | Garis 1px, seperti garis formulir |
| `--riso-red` | `#E8452C` | Tinta merah — **hanya** aksen, stempel, angka penting; jangan untuk teks badan |
| `--riso-blue` | `#1F3FE0` | Tinta biru — tautan, status aktif |
| `--ok` | `#2F6B2F` | Status selesai |
| `--warn` | `#8A5A00` | Status menunggu |

Kontras (diukur): `--ink` di `--surface` ≈ **13:1**; `--riso-blue` di `--surface` ≈ **7:1**; `--riso-red` di `--surface` ≈ **3.4:1** → **hanya untuk teks ≥ 24px atau elemen grafis**, tidak untuk paragraf.

### 2.3 Tipografi — tiga suara, semuanya sistem (nol biaya muat)

| Peran | Font | Ukuran | Aturan |
|---|---|---|---|
| Display / judul | `"Times New Roman", Times, serif` | 40–72px, `line-height: 0.95`, `letter-spacing: -0.02em` | Boleh italic untuk aksen; satu baris judul maksimal 3 baris |
| Body / UI | `"Helvetica Neue", Arial, sans-serif` | 16–17px, `line-height: 1.55` | Jangan dipakai untuk judul besar |
| Meta / label / angka | `"Courier New", monospace` | 11–13px, `letter-spacing: 0.08em`, UPPERCASE | Tanggal, kode tiket, status, label kolom, angka statistik |

Boleh tiga family di satu halaman — itu aturan anchor ini, bukan pelanggaran. Yang dilarang: menambahkan font keempat (Inter, Poppins, Montserrat, dsb.).

### 2.4 Struktur & tekstur

- **Rotasi:** elemen dekoratif 1.5°–3° (`rotate(-2deg)`), maksimal 3°; **input, label form, dan paragraf tidak pernah diputar**.
- **Garis:** 1px `--rule`, garis ganda (double rule) untuk kop halaman seperti kepala surat.
- **Halftone:** pola titik (`radial-gradient` tile 4px) hanya di atas **foto dan poster**, bukan teks.
- **Tepi sobek / perforasi:** pemisah bagian memakai SVG mask bergerigi halus; tiket aspirasi memakai garis putus-putus vertikal.
- **Misregistrasi (riso):** saat hover pada kartu, `text-shadow: 2px 0 var(--riso-red), -2px 0 var(--riso-blue)` selama 120ms. Tidak dipakai pada teks panjang.
- **Bayangan:** tidak ada bayangan blur. Kalau butuh kedalaman, pakai offset keras `3px 3px 0 var(--ink)`.
- **Radius:** 2px (hampir kotak) untuk input & kartu; 999px hanya untuk badge stempel.

### 2.5 Gerak

- Cepat dan "mekanis": 120–180ms, `cubic-bezier(.2,.8,.2,1)`; tidak ada easing lambat 500ms.
- Satu momen besar saja per halaman (lihat §2.6). Sisanya nyaris tanpa animasi.
- `prefers-reduced-motion: reduce` → semua rotasi/hover effect dimatikan, hanya opacity.

### 2.6 Pembeda yang harus terlihat di layar

**Stempel "DITERIMA".**
Saat formulir aspirasi terkirim, muncul stempel karet merah yang jatuh miring **-8°** ke atas kertas (scale 1.4 → 1 dengan sedikit overshoot, 180ms), diikuti kode tiket tercetak di bawahnya seperti struk. Efek yang sama dipakai untuk status `selesai` di halaman lacak ("SELESAI", biru) dan status buka beasiswa ("BUKA", merah).

Itu satu gerakan yang orang ingat, dan maknanya bukan hiasan: aspirasi Anda **diterima dan tercatat**.

### 2.7 Per halaman

**Beranda — "Kepala surat"**
Kop: nama departemen dalam Times besar, garis ganda, di bawahnya baris mono `DEPARTEMEN KESEJAHTERAAN MAHASISWA · BEM · PERIODE 2026/2027`. Empat kartu program (Profil, Aspirasi, Beasiswara, Info Event) tersusun seperti pengumuman ditempel, masing-masing miring 1–2° dengan potongan selotip (SVG). Kolom kanan: "Papan pengumuman" — 3 deadline beasiswa terdekat dan 2 event mendatang, font mono, seperti kliping. CTA utama satu saja: `Sampaikan aspirasi →` dengan underline tebal, bukan tombol gradien.

**Profil — "Surat resmi"**
Kop + stempel departemen. Deskripsi dalam dua kolom seperti laporan. Visi/misi sebagai daftar bernomor mono. Struktur organisasi: bagan garis sederhana (kartu + garis 1px), bukan gambar. Grid anggota: foto 1:1 dengan halftone + label mono jabatan di bawah, foto sedikit miring bergantian.

**Aspirasi — "Formulir"**
Halaman terasa seperti kertas formulir: kolom isian bergaris bawah, label mono kecil di kiri atas tiap field, nomor bagian `01 / 04` di margin kanan. Progres berupa empat kotak centang di atas, bukan progress bar. Tombol kirim: kotak hitam teks kertas, bayangan offset. Setelah kirim → stempel + kode tiket.

**Lacak — "Struk"**
Kode tiket dicetak besar mono dengan perforasi di kiri. Timeline status ditampilkan sebagai deretan paraf/stempel kecil dengan tanggal mono. Status aktif diberi stempel warna.

**Beasiswara — "Pengumuman"**
Kartu daftar seperti selebaran: judul Times, penyelenggara mono, badge `SISA 06 HARI` (mono, merah bila ≤ 3 hari), dan stempel `BUKA` / `AKAN DATANG` / `TUTUP`. Filter sebagai baris teks berkotak, bukan dropdown modern.

**Info Event — "Poster"**
Grid poster 4:5 dengan sudut selotip, judul di bawah poster dalam Times italic, tanggal sebagai angka besar. Tab "Mendatang" / "Arsip" memakai garis tebal, bukan pill.

**Admin — tenang, tetap satu keluarga**
Token sama, tetapi: **tanpa** rotasi, **tanpa** halftone di teks, kontras tinggi, tabel rapat dengan angka mono tabular. Tujuannya efisiensi kerja, bukan nostalgia. Satu elemen identitas tetap ada: garis ganda di header panel dan badge status bergaya stempel.

### 2.8 Dilarang (kalau muncul, arah visual gagal)

- Gradien ungu/biru, glassmorphism, blur, glow.
- Ilustrasi 3D isometrik atau maskot AI-generated tanpa izin.
- Font eksternal keempat (Poppins/Inter/Montserrat).
- `border-radius` besar (16px+) pada kartu utama.
- Bayangan lembut (`box-shadow: 0 8px 24px rgba(...)`).
- Teks badan berwarna merah riso.
- Rotasi pada field form atau tabel.
- Angka/statistik palsu untuk membuat halaman terlihat penuh.

---

## 3. Arah B — "Institusi Bersih" (Swiss) — alternatif

Kalau pengurus merasa Arah A terlalu "ramai" untuk acara resmi kampus, ini versi amannya, tetap dengan satu anchor penuh:

| Token | Nilai |
|---|---|
| `--surface` | `#F7F7F8`, `--card` `#FFFFFF` |
| `--ink` | `#111113` |
| `--rule` | `#DFDFE3` (hairline 1px) |
| `--accent` | `#002FA7` (Yves Klein Blue), satu warna saja |
| Tipografi | Satu family: `"Helvetica Neue", Helvetica, Arial` — display 56–80px `letter-spacing: -0.03em` |
| Struktur | Grid 12 kolom terlihat, rata kiri, angka folio di margin (`01 / 04`) |
| Gerak | Hampir nol; transisi opacity 150ms |

Pembeda Arah B: **folio & grid terbuka** — setiap bagian diberi nomor di margin kiri (`§ 02 · BEASISWARA`), grid hairline terlihat di desktop. Rapi, kredibel, sangat cepat, tapi tidak berkesan.

---

## 4. Yang saya butuh untuk mengunci arah visual

1. **Pilihan:** A atau B.
2. **Logo** (SVG/PNG ≥1000px, latar transparan) — nanti dikirim, tidak menghambat Tahap 1–2.
3. **Warna resmi kampus/BEM** bila ada. Kalau tidak ada: arah A tetap memakai kertas + tinta merah/biru, logo ditempel apa adanya.
4. **3 foto contoh** anggota (untuk menguji halftone & crop 1:1).

Sampai aset datang, Tahap 2 memakai placeholder netral (blok abu bertanda "FOTO") — bukan wajah atau nama karangan.

---

## 5. Keluaran desain di Tahap 2

- `/design` — katalog komponen: tombol (4 varian × 5 state), input, textarea, select, checkbox, badge stempel, kartu, alert, dialog, tabel, empty state, skeleton.
- Dua halaman contoh penuh: Beranda dan Aspirasi (statis, data nyata seadanya).
- Audit kontras otomatis untuk setiap pasangan warna.
- Screenshot desktop 1440 & mobile 390 sebagai bukti.

Kalau Arah A tidak lolos selera Anda setelah melihat dua halaman itu, keputusan pindah ke B diambil **sekarang** — bukan setelah semua halaman dibangun.