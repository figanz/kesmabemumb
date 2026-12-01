export const metadata = { title: "Profil" };

export default function ProfilPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
        § 01 · Profil
      </p>
      <h1 className="mt-3 max-w-2xl font-serif text-5xl leading-[1.05]">
        Departemen Kesejahteraan Mahasiswa
      </h1>

      <div className="mt-10 grid gap-8 border-t border-rule pt-8 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4 text-[16px] leading-relaxed text-ink-soft">
          <p>
            Deskripsi departemen, visi, dan misi akan diisi bersama pengurus pada
            Tahap 3.
          </p>
          <p>
            Halaman ini akan memuat bagan struktur, daftar anggota beserta foto
            dan jabatan, empat kartu program kerja, serta kontak dan jam layanan.
          </p>
        </div>
        <aside className="border border-rule bg-surface-card p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
            Status halaman
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>Konten nyata — menunggu aset pengurus</li>
            <li>Foto anggota — belum ada</li>
            <li>Tata letak final — Tahap 2–3</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}