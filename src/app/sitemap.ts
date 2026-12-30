import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/config/site";
import { services } from "@/lib/data/services";

const UPDATED = new Date("2026-11-06");

const STATIC_PATHS = [
  "/",
  "/solutions", "/website-development", "/solutions/hotel-receptionist", "/solutions/business-operations-assistant", "/solutions/real-estate-sales-agent", "/premium","/premium/about","/premium/founder","/premium/work","/premium/services","/premium/contact","/studio/index.html", "/uae", "/uae/about", "/uae/research","/uae/beta","/uae/guide","/uae/privacy",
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
