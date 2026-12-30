import type { Metadata } from 'next';
import type { Photo } from './projects';

export const studioName = 'ATELIER NOVA';

export function pageMetadata(title: string, description: string, path: string, image?: Photo): Metadata {
  const socialTitle = `${title} | ${studioName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: studioName,
      url: path,
      title: socialTitle,
      description,
      images: image ? [{ url: image.src, alt: image.alt }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: image ? [{ url: image.src, alt: image.alt }] : undefined,
    },
  };
}
