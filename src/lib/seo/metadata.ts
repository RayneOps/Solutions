import type { Metadata } from "next";

import { SITE_NAME, absoluteUrl } from "@/lib/config/site";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  /** Path of the page's Open Graph image route. Defaults to the site-wide image. */
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
}

/** Canonical URLs are absolute, built from NEXT_PUBLIC_SITE_URL and the route path. */
export function buildPageMetadata({ title, description, path, image, imageAlt, noindex = false }: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const images = [{ url: absoluteUrl(image ?? "/opengraph-image"), width: 1200, height: 630, alt: imageAlt ?? title }];
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: { type: "website", url, siteName: SITE_NAME, title, description, locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((item) => item.url) },
  };
}
