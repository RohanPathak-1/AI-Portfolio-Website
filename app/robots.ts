import type { MetadataRoute } from "next";

const productionUrl = "https://www.rohan-pathak.com.np";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/api/", "/internal/"],
    },
    sitemap: `${productionUrl}/sitemap.xml`,
    host: productionUrl,
  };
}
