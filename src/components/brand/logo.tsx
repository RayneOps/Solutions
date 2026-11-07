import { cn } from "@/lib/utils";

/** The RayneOps geometric R. Colours follow the surrounding theme (fg + teal node). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("h-7 w-7", className)} aria-hidden="true" focusable="false">
      <rect x="16" y="12" width="12" height="40" rx="3" className="fill-fg" />
      <path
        fillRule="evenodd"
        className="fill-fg"
        d="M16 12 H40 C46.6 12 52 17.4 52 24 C52 30.6 46.6 36 40 36 H24 V12 Z M28 19 H40 C42.76 19 45 21.24 45 24 C45 26.76 42.76 29 40 29 H28 Z"
      />
      <path d="M24 36 L34 36 L50 52 L38 52 Z" className="fill-fg" />
      <circle cx="40" cy="24" r="4.5" className="fill-human" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark />
      <span className="font-display text-lg font-semibold tracking-tight text-fg">
        RayneOps <span className="font-medium text-fg-muted">Solutions</span>
      </span>
    </span>
  );
}
