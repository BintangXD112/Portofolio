import type { Metadata } from "next";
import { profile } from "@/content/profile";

const configuredOrigin = process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);

export const siteOrigin = configuredOrigin ? new URL(configuredOrigin).origin : undefined;
const socialImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "Bintang Caesar, Software Engineer" };

export function pageMetadata(title: string, description: string, path: string, home = false): Metadata {
  const fullTitle = home ? title : `${title} · ${profile.name}`;
  const canonical = siteOrigin ? new URL(path, siteOrigin).href : undefined;

  return {
    title: home ? { absolute: title } : title,
    description,
    ...(canonical && { alternates: { canonical } }),
    openGraph: { title: fullTitle, description, url: canonical, siteName: profile.name, type: "website", locale: "en_US", images: [socialImage] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [socialImage] },
  };
}
