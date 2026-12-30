"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function Reveals() {
  const pathname = usePathname();
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("reveal-in");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08 });
    for (const element of document.querySelectorAll("[data-reveal]")) {
      if (element.getBoundingClientRect().top >= window.innerHeight) element.classList.add("will-reveal");
      observer.observe(element);
    }
    return () => {
      observer.disconnect();
      document.querySelectorAll(".will-reveal").forEach((element) => element.classList.remove("will-reveal"));
    };
  }, [pathname]);
  return null;
}
