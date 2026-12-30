'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function Reveals() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add('revealed');
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.editorial-picture, .section-title, .experience-tile').forEach((element) => {
      if (element.getBoundingClientRect().top >= window.innerHeight) element.classList.add('reveal-pending');
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      document.querySelectorAll('.reveal-pending').forEach((element) => element.classList.remove('reveal-pending'));
    };
  }, [pathname]);
  return null;
}
