"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

/**
 * Tiny scroll-scene driver: writes a 0→1 progress value to the CSS variable
 * `--p` and marks the element `data-live`. All choreography lives in CSS and is
 * scoped to [data-live], so without JS (or with reduced motion) every scene is
 * simply shown in its finished state.
 *
 *  through – 0 as the top enters the viewport, 1 as the bottom leaves it
 *  enter   – 0 as the top enters the viewport, 1 when the top reaches the upper third
 *  cover   – 0 at page position, 1 after scrolling one element height (sticky heroes)
 */
export function Scene({
  children,
  as: Tag = "div",
  mode = "through",
  className,
  id,
  style,
}: {
  children: ReactNode;
  as?: ElementType;
  mode?: "through" | "enter" | "cover";
  className?: string;
  id?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!el || motion.matches) return;
    let frame = 0;
    let near = true;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const raw =
        mode === "cover" ? window.scrollY / r.height
        : mode === "enter" ? (vh - r.top) / (vh * 0.66)
        : (vh - r.top) / (vh + r.height);
      el.style.setProperty("--p", Math.min(1, Math.max(0, raw)).toFixed(4));
    };
    const request = () => {
      if (near && !frame) frame = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting || mode === "cover";
        request();
      },
      { rootMargin: "20% 0px" },
    );
    update();
    el.dataset.live = "";
    io.observe(el);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancelAnimationFrame(frame);
      delete el.dataset.live;
    };
  }, [mode]);

  return (
    <Tag ref={ref} id={id} className={className} style={style}>
      {children}
    </Tag>
  );
}
