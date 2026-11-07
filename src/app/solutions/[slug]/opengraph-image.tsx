import { getService, services } from "@/lib/data/services";
import { OG_SIZE, renderOgImage } from "@/lib/seo/og-image";

export const alt = "RayneOps Solutions service";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  return renderOgImage({
    eyebrow: "RayneOps Solutions",
    title: service?.name ?? "AI Automation Services",
    description: service?.summary ?? "Practical AI workflows, agents and integrations.",
  });
}
