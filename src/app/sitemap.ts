import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { DE_PAGES, pathForLang } from "@/lib/langRoutes";
import { RATGEBER } from "@/lib/ratgeber";

const EN_ONLY = ["/checkout"];
// German-only pages (no English version yet).
const DE_ONLY = ["/de/andenken", "/de/ratgeber", ...RATGEBER.map((a) => `/de/ratgeber/${a.slug}`)];

// Hidden pages (redirected in next.config.ts), left out of the sitemap.
const HIDDEN = ["/showroom"];

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;
  const pairs = DE_PAGES.filter((p) => !HIDDEN.includes(p)).flatMap((path) => {
    const de = pathForLang(path, "de");
    const alternates = { languages: { en: url(path), de: url(de), "x-default": url(path) } };
    return [
      { url: url(path), changeFrequency: "weekly" as const, priority: path === "/" ? 1 : 0.7, alternates },
      { url: url(de), changeFrequency: "weekly" as const, priority: path === "/" ? 1 : 0.7, alternates },
    ];
  });
  const single = [...EN_ONLY, ...DE_ONLY].map((path) => ({ url: url(path), changeFrequency: "weekly" as const, priority: 0.7 }));
  return [...pairs, ...single];
}
