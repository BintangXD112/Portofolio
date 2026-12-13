import type { MetadataRoute } from "next";
import { navigation } from "@/content/profile";
import { projects } from "@/content/projects";
import { siteOrigin } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];

  const paths = [...navigation.map(({ href }) => href), ...projects.map(({ slug }) => `/projects/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteOrigin).href }));
}
