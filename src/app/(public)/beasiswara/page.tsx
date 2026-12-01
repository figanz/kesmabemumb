export const metadata = { title: "Beasiswara" };

export default function BeasiswaraPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
        § 03 · Beasiswara
      </p>
      <h1 className="mt-3 font-serif text-5xl leading-[1.05]">
        Informasi beasiswa
      </h1>
      <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink-soft">
        Beasiswa internal kampus, pemerintah, dan swasta — lengkap dengan
        persyaratan, tenggat, dan tautan pendaftaran resmi.
      </p>

      <div className="mt-10 border border-rule bg-surface-card px-6 py-16 text-center">
        <p className="font-serif text-2xl">Belum ada beasiswa terbit</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
          Daftar ini terhubung ke database pada Tahap 5. Selama kosong, halaman
          menampilkan keadaan apa adanya — bukan contoh beasiswa karangan.
        </p>
      </div>
    </div>
  );
}