"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";

/** Full-bleed image with a subtle scroll parallax (transform only, rAF-throttled, off for reduced motion). */
export function ParallaxImage({
  src,
  alt = "",
  priority = false,
  sizes = "100vw",
  speed = 0.1,
  position = "center",
  className = "",
}: {
  src: StaticImageData | string;
  alt?: string;
  priority?: boolean;
  sizes?: string;
  speed?: number;
  position?: string;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = wrap.current;
    const i = inner.current;
    if (!w || !i || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let visible = true;
    const update = () => {
      frame = 0;
      const r = w.getBoundingClientRect();
      const offset = (r.top + r.height / 2 - window.innerHeight / 2) * -speed;
      i.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) onScroll();
    });
    io.observe(w);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [speed]);

  return (
    <div ref={wrap} className={`parallax ${className}`} aria-hidden={alt ? undefined : true}>
      <div ref={inner} className="parallax-inner">
        <Image
          src={src} alt={alt} fill preload={priority} sizes={sizes}
          placeholder={typeof src === "string" ? "empty" : "blur"} style={{ objectFit: "cover", objectPosition: position }} />
      </div>
    </div>
  );
}
