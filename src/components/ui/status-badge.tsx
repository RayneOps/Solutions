import { DEMO_STATUS_LABEL } from "@/lib/demos/demonstrations";
import type { DemoStatus } from "@/lib/demos/types";
import { cn } from "@/lib/utils";

const CLASSES: Record<DemoStatus, string> = {
  planned: "border-border-strong bg-transparent text-fg-muted",
  "in-preparation": "border-warning/30 bg-warning-soft text-warning",
  available: "border-success/30 bg-success-soft text-success",
};

/** Status is conveyed by text, never by colour alone. */
export function StatusBadge({ status, className }: { status: DemoStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.08em]",
        CLASSES[status],
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-1.5 w-1.5 rounded-full", status === "available" ? "bg-success" : status === "in-preparation" ? "bg-warning" : "bg-fg-subtle")}
      />
      {DEMO_STATUS_LABEL[status]}
    </span>
  );
}
