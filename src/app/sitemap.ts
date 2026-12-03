import type { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: Array<{ path: string; priority: number }> = [
    { path: "", priority: 1 },
    { path: "/aspirasi", priority: 0.9 },
    { path: "/aspirasi/lacak", priority: 0.7 },
    { path: "/beasiswara", priority: 0.9 },
    { path: "/event", priority: 0.8 },
    { path: "/profil", priority: 0.6 },
  ];

  return routes.map((r) => ({
    url: `${base}${r.path}`,
    lastModified: now,
    changeFrequency: r.path === "" ? "weekly" : "monthly",
    priority: r.priority,
  }));
}
