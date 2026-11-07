import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  /** 1 for the page title, 2 for sections (default). */
  level?: 1 | 2;
  align?: "left" | "center";
  className?: string;
  id?: string;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent", className)}>{children}</p>
  );
}

export function SectionHeading({ eyebrow, title, description, level = 2, align = "left", className, id }: SectionHeadingProps) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Heading
        id={id}
        className={cn(
          "balance-text font-display font-semibold tracking-tight text-fg",
          eyebrow && "mt-3",
          level === 1 ? "text-4xl sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]" : "text-3xl sm:text-4xl",
        )}
      >
        {title}
      </Heading>
      {description ? <div className="mt-5 text-lg leading-relaxed text-fg-muted">{description}</div> : null}
    </div>
  );
}
