import { OG_SIZE, renderOgImage } from "@/lib/seo/og-image";

export const alt = "RayneOps Solutions — AI Automation Services";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "RayneOps Solutions",
    title: "AI automation built around how your business actually runs.",
    description: "Workflows, agents and integrations, scoped one process at a time, with a person approving the steps that matter.",
  });
}
