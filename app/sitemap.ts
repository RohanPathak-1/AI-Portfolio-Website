import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";

const productionUrl = "https://www.rohan-pathak.com.np";

export default function sitemap():MetadataRoute.Sitemap{
  const routes=["","/about","/services","/blog","/contact","/privacy","/terms"].map(path=>({url:`${productionUrl}${path}`,lastModified:new Date(),changeFrequency:path===""?"weekly" as const:"monthly" as const,priority:path===""?1:.7}));
  return [...routes,...blogPosts.map(post=>({url:`${productionUrl}/blog/${post.slug}`,lastModified:new Date(`${post.publishedAt}T00:00:00`),changeFrequency:"monthly" as const,priority:.75}))];
}
