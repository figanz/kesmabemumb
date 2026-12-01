import Link from "next/link";

export const metadata = { title: "Aspirasi" };

export default function AspirasiPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
        § 02 · Aspirasi
      </p>
      <h1 className="mt-3 font-serif text-5xl leading-[1.05]">
        Sampaikan pengaduan
      </h1>
      <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">
        Semua permasalahan kampus — akademik, fasilitas, kesejahteraan, hingga
        layanan administrasi — masuk lewat kanal ini dan dicatat dengan kode
        tiket. Identitas pelapor bersifat opsional.
      </p>

      <div className="mt-8 border border-rule bg-surface-card p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
          Formulir 4 langkah
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Formulir pengaduan, anti-spam, dan kode tiket dibangun pada Tahap 7.
          Halaman ini sengaja belum menampilkan kolom isian agar tidak ada form
          yang terlihat aktif tetapi tidak menyimpan apa pun.
        </p>
      </div>

      <p className="mt-6 text-sm text-ink-soft">
        Sudah punya kode tiket?{" "}
        <Link href="/aspirasi/lacak" className="text-accent underline underline-offset-4">
          Lacak status aspirasi
        </Link>
      </p>
    </div>
  );
}