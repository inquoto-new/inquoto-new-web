import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { projects } from "@/content/work";
import { posts } from "@/content/posts";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/work", "/insights", "/about", "/careers", "/contact", "/privacy", "/terms",
    ...services.map((s) => `/services/${s.slug}`), ...projects.map((p) => `/work/${p.slug}`), ...posts.map((p) => `/insights/${p.slug}`),
  ].map((p) => ({ url: site.url + p }));
}
