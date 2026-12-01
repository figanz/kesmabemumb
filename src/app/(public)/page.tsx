import Link from "next/link";

const program = [
  {
    href: "/profil",
    title: "Profil",
    desc: "Struktur, anggota, dan program kerja departemen.",
  },
  {
    href: "/aspirasi",
    title: "Aspirasi",
    desc: "Kanal pengaduan permasalahan kampus, tercatat dan bisa dilacak.",
  },
  {
    href: "/beasiswara",
    title: "Beasiswara",
    desc: "Informasi beasiswa lengkap dengan tenggat dan cara mendaftar.",
  },
  {
    href: "/event",
    title: "Info Event",
    desc: "Agenda kegiatan mendatang dan arsip kegiatan sebelumnya.",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-5">
      <section className="border-b border-rule py-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
          Departemen Kesejahteraan Mahasiswa · BEM
        </p>
        <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.02] sm:text-6xl">
          Menyuarakan, menindaklanjuti, menyejahterakan.
        </h1>
        <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink-soft">
          Satu tempat untuk menyampaikan aspirasi, menemukan beasiswa, dan
          mengikuti kegiatan departemen.
        </p>
        <Link
          href="/aspirasi"
          className="mt-8 inline-block border border-ink bg-ink px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-surface"
        >
          Sampaikan aspirasi →
        </Link>
      </section>

      <section className="border-b border-rule py-10">
        <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-soft">
          Program kerja
        </h2>
        <div className="mt-5 grid gap-px bg-rule sm:grid-cols-2">
          {program.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="group bg-surface-card p-6 transition-colors hover:bg-surface"
            >
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-soft">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-serif text-2xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {item.desc}
              </p>
              <span className="mt-4 inline-block font-mono text-xs uppercase tracking-[0.12em] text-accent group-hover:underline group-hover:underline-offset-4">
                Buka →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-10">
        <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-soft">
          Alur aspirasi
        </h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-4">
          {[
            "Kirim pengaduan",
            "Diverifikasi staff",
            "Ditindaklanjuti Kesma Peduli",
            "Selesai, terlacak lewat kode tiket",
          ].map((step, i) => (
            <li key={step} className="border border-rule p-4">
              <span className="font-mono text-[11px] text-ink-soft">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-1 text-sm">{step}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}