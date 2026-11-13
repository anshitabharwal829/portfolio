import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/about", "/experience", "/skills", "/contact", "/projects", "/lab", "/activity", "/ask"].map((p) => ({ url: `${profile.siteUrl}${p}`, changeFrequency: "monthly" as const, priority: 0.7 }));
  const cases = projects.map((p) => ({ url: `${profile.siteUrl}/projects/${p.id}`, changeFrequency: "monthly" as const, priority: 0.6 }));
  return [{ url: profile.siteUrl, changeFrequency: "monthly", priority: 1 }, ...pages, ...cases];
}
