export const metadata = { title: "Lacak status aspirasi" };

export default function LacakPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-14">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
        § 02b · Lacak
      </p>
      <h1 className="mt-3 font-serif text-4xl leading-[1.1]">
        Lacak status aspirasi
      </h1>
      <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">
        Masukkan kode tiket untuk melihat posisi pengaduan Anda. Pelacakan
        dibangun pada Tahap 7 bersama formulir pengaduan.
      </p>
      <p className="mt-6 font-mono text-sm">
        Format kode:{" "}
        <span className="border border-rule bg-surface-card px-2 py-1">
          KSM-2026-000142
        </span>
      </p>
    </div>
  );
}