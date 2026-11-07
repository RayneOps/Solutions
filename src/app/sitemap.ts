import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/config/site";
import { services } from "@/lib/data/services";

const UPDATED = new Date("2026-11-06");

const STATIC_PATHS = [
  "/",
  "/solutions",
  "/how-we-work",
  "/demonstrations",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
  "/enquiry-data",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...STATIC_PATHS.map((path) => ({ url: absoluteUrl(path), lastModified: UPDATED })),
    ...services.map((service) => ({ url: absoluteUrl(`/solutions/${service.slug}`), lastModified: UPDATED })),
  ];
}
