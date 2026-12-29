import type { MetadataRoute } from "next";

// Public pages only. Private pages need a login, so search engines can't read them.
const pages = ["/", "/studios"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({ url: `https://studiospace-talha.vercel.app${path}` }));
}
