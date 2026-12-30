'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function Reveals() {
  const path = usePathname();

  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });

    const main = document.querySelector('main');
    function observeContent() {
      main?.querySelectorAll('[data-reveal]:not(.revealed)').forEach((element) => observer.observe(element));
    }
    observeContent();
    const mutations = new MutationObserver(observeContent);
    if (main) mutations.observe(main, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [path]);

  return null;
}
