import { demoAsset, demoPath } from "../demo-paths";
import type { Metadata } from 'next';
import type { Photo } from './content';
import { photos } from './content';

export const navigation = [
  ['Our Stays', demoPath('/stays')], ['Experiences', demoPath('/experiences')], ['Dining', demoPath('/dining')],
  ['Gallery', demoPath('/gallery')], ['Our Story', demoPath('/our-story')],
] as const;

export function pageMeta(title: string, description: string, photo: Photo = photos.hero): Metadata {
  return {
    title,
    description,
    openGraph: {
      type: 'website', siteName: 'Maison Azure', title: `${title} | Maison Azure`, description,
      images: [{ url: demoAsset(`/images/${photo.file}.webp`), alt: photo.alt }],
    },
  };
}

export function enquiryPath(options: Record<string, string> = {}) {
  const query = new URLSearchParams(options).toString();
  return query ? demoPath(`/contact?${query}`) : demoPath('/contact');
}
