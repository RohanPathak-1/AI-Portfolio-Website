import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";

const productionUrl = "https://www.rohan-pathak.com.np";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPaths = ["", "/about", "/services", "/blog", "/contact", "/privacy", "/terms"];
  const pages = publicPaths.map((path) => ({ url: `${productionUrl}${path}` }));
  const articles = blogPosts.map((post) => ({
    url: `${productionUrl}/blog/${post.slug}`,
    lastModified: post.publishedAt,
  }));

  return [...pages, ...articles];
}
