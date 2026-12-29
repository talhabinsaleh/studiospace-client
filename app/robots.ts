import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/dashboard", "/add-studio", "/my-listings", "/my-bookings", "/wishlist", "/studios/edit/"] },
    sitemap: "https://studiospace-talha.vercel.app/sitemap.xml",
  };
}
