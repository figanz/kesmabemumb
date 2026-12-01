export const metadata = { title: "Info Event" };

export default function EventPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
        § 04 · Info Event
      </p>
      <h1 className="mt-3 font-serif text-5xl leading-[1.05]">Agenda kegiatan</h1>
      <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink-soft">
        Kegiatan mendatang dan arsip kegiatan departemen, lengkap dengan waktu,
        lokasi, dan tautan pendaftaran.
      </p>

      <div className="mt-10 grid gap-px bg-rule sm:grid-cols-2">
        {["Mendatang", "Arsip"].map((tab) => (
          <div key={tab} className="bg-surface-card px-6 py-14 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
              {tab}
            </p>
            <p className="mt-2 font-serif text-xl">Belum ada kegiatan</p>
            <p className="mt-2 text-sm text-ink-soft">
              Terhubung ke database pada Tahap 6.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}