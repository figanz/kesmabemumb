import type { ReactNode } from "react";
import Link from "next/link";

const nav = [
  { href: "/profil", label: "Profil" },
  { href: "/aspirasi", label: "Aspirasi" },
  { href: "/beasiswara", label: "Beasiswara" },
  { href: "/event", label: "Info Event" },
];

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-ink focus:bg-surface-card focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase"
      >
        Lompat ke konten
      </a>

      <header className="bg-surface">
        <div className="mx-auto max-w-5xl px-5 pt-6">
          {/* Kop surat: garis ganda atas, nama departemen, baris meta */}
          <div className="rule-double flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pt-4">
            <Link href="/" className="group">
              <span className="font-[family-name:var(--font-display)] text-2xl leading-none tracking-[-0.02em] sm:text-3xl">
                KESMA
              </span>
              <span className="ml-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-ink-soft">
                Kesejahteraan Mahasiswa
              </span>
            </Link>

            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-ink-soft">
              BEM · Periode 2026/2027
            </p>
          </div>

          <div className="rule-thin mt-3 flex items-center justify-between gap-4 py-3">
            {/* Nav desktop */}
            <nav aria-label="Navigasi utama" className="hidden sm:block">
              <ul className="flex flex-wrap items-center gap-6">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-ink-soft underline-offset-4 transition-riso hover:text-riso-blue hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Nav mobile — <details> supaya tetap jalan tanpa JavaScript */}
            <details className="w-full sm:hidden">
              <summary className="cursor-pointer list-none font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-ink-soft [&::-webkit-details-marker]:hidden">
                Menu
              </summary>
              <nav aria-label="Navigasi utama (mobile)" className="mt-3">
                <ul className="grid gap-2 border-t border-rule pt-3">
                  {nav.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="block py-1 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-ink-soft"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </details>

            <Link
              href="/aspirasi"
              className="hidden shrink-0 border border-ink bg-ink px-4 py-2 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-surface transition-riso hover:bg-riso-blue hover:border-riso-blue sm:inline-block"
            >
              Sampaikan aspirasi
            </Link>
          </div>
        </div>
      </header>

      <main id="konten" className="flex-1">
        {children}
      </main>

      <footer className="mt-16 bg-surface">
        <div className="mx-auto max-w-5xl px-5 pb-10">
          <div className="rule-double pt-5">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div>
                <p className="font-[family-name:var(--font-display)] text-lg">
                  Departemen Kesejahteraan Mahasiswa
                </p>
                <p className="mt-1 max-w-md text-sm text-ink-soft">
                  Kanal aspirasi, informasi beasiswa, dan agenda kegiatan
                  mahasiswa.
                </p>
              </div>

              <nav aria-label="Navigasi footer">
                <ul className="grid gap-1.5">
                  {[...nav, { href: "/aspirasi/lacak", label: "Lacak aspirasi" }].map(
                    (item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-ink-soft hover:text-riso-blue"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
              </nav>
            </div>

            <p className="mt-8 border-t border-rule pt-4 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-ink-soft">
              Periode 2026/2027
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
