import { BUSINESS_LINE, PARENT_NAME, PARENT_URL, SITE_DESCRIPTION, SITE_NAME, absoluteUrl, getSiteUrl } from "@/lib/config/site";
import type { Service } from "@/lib/data/services";

// Only schema types that describe the content accurately: no offers, prices, ratings or reviews.

const parentOrganization = { "@type": "Organization", name: PARENT_NAME, url: PARENT_URL };

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    alternateName: BUSINESS_LINE,
    url: getSiteUrl().origin,
    description: SITE_DESCRIPTION,
    logo: absoluteUrl("/icon.svg"),
    parentOrganization,
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: getSiteUrl().origin,
    description: SITE_DESCRIPTION,
    publisher: parentOrganization,
  };
}

export function breadcrumbSchema(items: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: "AI automation consulting and implementation",
    description: service.summary,
    url: absoluteUrl(`/solutions/${service.slug}`),
    provider: { "@type": "Organization", name: SITE_NAME, url: getSiteUrl().origin, parentOrganization },
    areaServed: "Worldwide",
  };
}

export function serviceCatalogSchema(list: Service[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "RayneOps AI Automation Services",
    itemListElement: list.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.name,
      url: absoluteUrl(`/solutions/${service.slug}`),
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
