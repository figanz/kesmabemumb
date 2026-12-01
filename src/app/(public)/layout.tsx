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
      <header className="border-b border-rule bg-surface-card">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <Link href="/" className="font-serif text-xl leading-none">
            KESMA
            <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
              Kesejahteraan Mahasiswa
            </span>
          </Link>
          <nav aria-label="Navigasi utama">
            <ul className="flex flex-wrap items-center gap-5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-mono text-xs uppercase tracking-[0.12em] text-ink-soft underline-offset-4 hover:text-accent hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-16 border-t border-rule bg-surface-card">
        <div className="mx-auto max-w-5xl px-5 py-8 text-sm text-ink-soft">
          <p className="font-serif text-base text-ink">
            Departemen Kesejahteraan Mahasiswa
          </p>
          <p className="mt-1">
            Kanal aspirasi, informasi beasiswa, dan agenda kegiatan.
          </p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em]">
            Periode 2026/2027 · Kontak menyusul
          </p>
        </div>
      </footer>
    </>
  );
}