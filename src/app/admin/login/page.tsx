export const metadata = { title: "Masuk admin", robots: { index: false } };

export default function AdminLoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-5">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
        Panel admin
      </p>
      <h1 className="mt-3 font-serif text-4xl leading-[1.1]">Masuk</h1>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        Akun admin dibuat oleh Super Admin — tidak ada pendaftaran publik.
        Autentikasi dan pembatasan peran aktif pada Tahap 4.
      </p>
      <p className="mt-6 border border-rule bg-surface-card p-4 font-mono text-xs">
        Belum ada akun. Tidak ada form login yang berfungsi di tahap ini.
      </p>
    </main>
  );
}