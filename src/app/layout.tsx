import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "KESMA — Departemen Kesejahteraan Mahasiswa",
    template: "%s · KESMA",
  },
  description:
    "Kanal aspirasi mahasiswa, informasi beasiswa, dan agenda kegiatan Departemen Kesejahteraan Mahasiswa BEM.",
  applicationName: "KESMA",
  authors: [{ name: "Departemen Kesejahteraan Mahasiswa" }],
  creator: "Departemen Kesejahteraan Mahasiswa",
  publisher: "Departemen Kesejahteraan Mahasiswa",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "KESMA",
    url: siteUrl,
    title: "KESMA — Departemen Kesejahteraan Mahasiswa",
    description:
      "Kanal aspirasi mahasiswa, informasi beasiswa, dan agenda kegiatan Departemen Kesejahteraan Mahasiswa BEM.",
  },
  twitter: {
    card: "summary_large_image",
    title: "KESMA — Departemen Kesejahteraan Mahasiswa",
    description:
      "Kanal aspirasi mahasiswa, informasi beasiswa, dan agenda kegiatan Departemen Kesejahteraan Mahasiswa BEM.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ede4cf",
  colorScheme: "light",
};

/**
 * JSON-LD Organization. Hanya memuat fakta yang memang benar:
 * nama departemen, induk organisasi, dan URL situs.
 * Kontak belum diisi karena datanya belum ada — bukan dikarang.
 */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Departemen Kesejahteraan Mahasiswa",
  alternateName: "KESMA",
  url: siteUrl,
  parentOrganization: {
    "@type": "Organization",
    name: "Badan Eksekutif Mahasiswa",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className="h-full">
      <body className="flex min-h-full flex-col">
        {children}
        <script
          type="application/ld+json"
          // Statis, dibangun di server dari konstanta di atas — bukan input pengguna.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
