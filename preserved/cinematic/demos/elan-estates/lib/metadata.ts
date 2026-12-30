import { demoAsset } from "../demo-paths";
import type { Metadata } from "next";

export function pageMetadata(title: string, description: string, image = demoAsset("/images/hero.webp")): Metadata {
  return {
    title,
    description,
    openGraph: { title: `${title} | ÉLAN Estates`, description, siteName: "ÉLAN Estates", type: "website", images: [{ url: image }] },
  };
}
