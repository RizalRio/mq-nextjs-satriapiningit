import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  // Ganti dengan domain aslimu
  const baseUrl = "https://satriapiningit.my.id";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/private/", // Kalau ada halaman rahasia
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
