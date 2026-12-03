import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Beranda",
  description:
    "Sampaikan aspirasi kesejahteraan mahasiswa, lacak tindak lanjutnya, dan temukan informasi beasiswa serta agenda kegiatan KESMA.",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "KESMA — Departemen Kesejahteraan Mahasiswa",
    description:
      "Sampaikan aspirasi kesejahteraan mahasiswa, lacak tindak lanjutnya, dan temukan informasi beasiswa serta agenda kegiatan KESMA.",
  },
};

const kanal = [
  {
    no: "01",
    href: "/aspirasi",
    judul: "Aspirasi",
    isi: "Laporkan persoalan kesejahteraan yang kamu alami atau temui di kampus.",
    aksi: "Tulis aspirasi",
    rotasi: "-1.2deg",
  },
  {
    no: "02",
    href: "/aspirasi/lacak",
    judul: "Lacak",
    isi: "Masukkan kode tiket untuk melihat status dan catatan tindak lanjut.",
    aksi: "Cek kode tiket",
    rotasi: "0.8deg",
  },
  {
    no: "03",
    href: "/beasiswara",
    judul: "Beasiswara",
    isi: "Daftar beasiswa yang sedang dibuka, lengkap dengan tenggat dan syarat.",
    aksi: "Lihat daftar",
    rotasi: "-0.6deg",
  },
  {
    no: "04",
    href: "/event",
    judul: "Info Event",
    isi: "Agenda kegiatan departemen: sosialisasi, pendampingan, dan layanan.",
    aksi: "Lihat agenda",
    rotasi: "1deg",
  },
];

const alur = [
  {
    no: "01",
    judul: "Tulis",
    isi: "Isi formulir. Pilih kategori dan uraikan persoalan sedetail mungkin.",
  },
  {
    no: "02",
    judul: "Kirim",
    isi: "Kiriman diverifikasi Turnstile, lalu dicatat dengan nomor urut.",
  },
  {
    no: "03",
    judul: "Terima kode",
    isi: "Kamu mendapat kode tiket. Simpan — kode itu satu-satunya kunci pelacakan.",
  },
  {
    no: "04",
    judul: "Lacak",
    isi: "Pantau status sampai selesai. Setiap perubahan punya catatan dan tanggal.",
  },
];

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "KESMA",
  alternateName: "Departemen Kesejahteraan Mahasiswa",
  inLanguage: "id-ID",
};

export default function Beranda() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      <div className="mx-auto max-w-5xl px-5">
        {/* ——— Kop surat ——— */}
        <section className="pt-10 sm:pt-14" aria-labelledby="judul-beranda">
          <p className="meta-label">
            Departemen Kesejahteraan Mahasiswa · BEM · Periode 2026/2027
          </p>

          <h1
            id="judul-beranda"
            className="mt-3 font-display text-[clamp(2.6rem,8vw,5.25rem)] leading-[0.95] tracking-[-0.03em]"
          >
            Kesejahteraan
            <br />
            Mahasiswa
          </h1>

          <div className="rule-double mt-6" />

          <div className="mt-6 grid gap-8 sm:grid-cols-12">
            <p className="text-[17px] leading-[1.6] text-ink-soft sm:col-span-7 sm:text-lg">
              Aspirasi mahasiswa sering hilang di ruang obrolan. Di sini setiap
              laporan dicatat, diberi nomor, dan ditindaklanjuti — supaya kamu
              bisa menuntut jawaban, bukan menunggu kabar.
            </p>

            <div className="sm:col-span-5 sm:justify-self-end">
              <Link
                href="/aspirasi"
                className="inline-flex items-baseline gap-2 border-b-2 border-ink pb-1 font-display text-2xl transition-riso hover:border-riso-red hover:text-riso-red"
              >
                Sampaikan aspirasi
                <span aria-hidden="true">→</span>
              </Link>
              <p className="mt-3 max-w-xs font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">
                Tanpa akun. Identitas tidak ditampilkan.
              </p>
            </div>
          </div>
        </section>

        {/* ——— Kanal + papan pengumuman ——— */}
        <section className="mt-14 sm:mt-20" aria-labelledby="judul-kanal">
          <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-2">
            <h2 id="judul-kanal" className="font-display text-xl sm:text-2xl">
              Empat pintu masuk
            </h2>
            <span className="meta-label">01 / 03</span>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
              {kanal.map((k) => (
                <article
                  key={k.no}
                  style={{ rotate: k.rotasi }}
                  className="relative flex flex-col border border-ink bg-surface-card p-5 transition-riso hover:rotate-0"
                >
                  <span
                    aria-hidden="true"
                    className="tape -top-2 left-6 -rotate-2"
                  />
                  <p className="font-mono text-[11px] tracking-[0.14em] text-ink-soft">
                    {k.no}
                  </p>
                  <h3 className="mt-2 font-display text-2xl">{k.judul}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {k.isi}
                  </p>
                  <Link
                    href={k.href}
                    className="mt-4 inline-block border-b border-ink pb-0.5 font-mono text-[11px] uppercase tracking-[0.12em] hover:border-riso-blue hover:text-riso-blue"
                  >
                    {k.aksi} →
                  </Link>
                </article>
              ))}
            </div>

            {/* Papan pengumuman: kosong secara jujur, bukan diisi angka karangan */}
            <aside
              className="lg:col-span-4 lg:self-start"
              aria-labelledby="judul-papan"
            >
              <div className="border border-rule bg-surface-alt p-5">
                <h2
                  id="judul-papan"
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft"
                >
                  Papan pengumuman
                </h2>
                <div className="mt-4 border-t border-rule pt-4">
                  <p className="font-display text-lg leading-snug">
                    Belum ada pengumuman yang dipasang.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Begitu ada beasiswa dibuka atau agenda dijadwalkan, isinya
                    muncul di sini.
                  </p>
                </div>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-rule pt-4">
                  <div>
                    <dt className="meta-label">Beasiswa dibuka</dt>
                    <dd className="tabular mt-1 text-2xl">—</dd>
                  </div>
                  <div>
                    <dt className="meta-label">Agenda terdekat</dt>
                    <dd className="tabular mt-1 text-2xl">—</dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </section>

        {/* ——— Alur aspirasi ——— */}
        <section className="mt-16 sm:mt-24" aria-labelledby="judul-alur">
          <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-2">
            <h2 id="judul-alur" className="font-display text-xl sm:text-2xl">
              Bagaimana aspirasi diproses
            </h2>
            <span className="meta-label">02 / 03</span>
          </div>

          <ol className="mt-6">
            {alur.map((a, i) => (
              <li
                key={a.no}
                className={`grid gap-2 py-5 sm:grid-cols-12 sm:gap-6 ${
                  i > 0 ? "border-t border-rule" : ""
                }`}
              >
                <span className="tabular text-sm text-ink-soft sm:col-span-1">
                  {a.no}
                </span>
                <h3 className="font-display text-xl sm:col-span-3">{a.judul}</h3>
                <p className="text-sm leading-relaxed text-ink-soft sm:col-span-8">
                  {a.isi}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">
            Rata-rata status pertama keluar dalam 7 hari kerja.
          </p>
        </section>

        {/* ——— Penutup ——— */}
        <section className="mt-16 sm:mt-24" aria-labelledby="judul-penutup">
          <div className="rule-double" />
          <div className="mt-8 flex items-end justify-between gap-6">
            <h2
              id="judul-penutup"
              className="max-w-3xl font-display text-[clamp(1.9rem,5vw,3rem)] leading-[1.05] tracking-[-0.02em]"
            >
              Ada yang tidak beres dengan kesejahteraanmu di kampus?
            </h2>
            <span className="meta-label">03 / 03</span>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-2xl text-sm leading-relaxed text-ink-soft">
              Kamu juga bisa membaca{" "}
              <Link href="/profil" className="border-b border-ink hover:border-riso-blue hover:text-riso-blue">
                profil departemen
              </Link>{" "}
              untuk tahu siapa yang menangani aspirasimu.
            </p>
            <Link
              href="/aspirasi"
              className="shrink-0 border border-ink bg-ink px-5 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-surface transition-riso hover:border-riso-blue hover:bg-riso-blue"
            >
              Mulai dari sini →
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
