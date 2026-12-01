import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "KESMA — Departemen Kesejahteraan Mahasiswa",
    template: "%s · KESMA",
  },
  description:
    "Kanal aspirasi mahasiswa, informasi beasiswa, dan agenda kegiatan Departemen Kesejahteraan Mahasiswa.",
  applicationName: "KESMA",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "KESMA",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
