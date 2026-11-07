import { Person } from "@/components/ui/icons";
import type { StepKind, Workflow } from "@/lib/data/services";
import { cn } from "@/lib/utils";

export const STEP_KIND_LABEL: Record<StepKind, string> = {
  trigger: "Trigger",
  ai: "AI-assisted",
  system: "Automated",
  human: "Human checkpoint",
  output: "Outcome",
};

const NODE_CLASSES: Record<StepKind, string> = {
  trigger: "border-border-strong bg-surface",
  ai: "border-accent-soft-border bg-accent-soft",
  system: "border-border-strong bg-surface",
  human: "border-human-border bg-human-soft",
  output: "border-fg/25 bg-surface",
};

const KIND_TEXT: Record<StepKind, string> = {
  trigger: "text-fg-subtle",
  ai: "text-accent-text",
  system: "text-fg-subtle",
  human: "text-human-text",
  output: "text-fg-subtle",
};

interface WorkflowDiagramProps {
  workflow: Workflow;
  /** compact hides step details, for previews. */
  compact?: boolean;
  /** Heading level used for the diagram title. Pass null to omit the title. */
  titleAs?: "h2" | "h3" | null;
  className?: string;
}

/**
 * An illustrative workflow, rendered as an ordered list so it reads correctly to assistive technology.
 * Vertical on small screens, horizontal from the lg breakpoint.
 */
export function WorkflowDiagram({ workflow, compact = false, titleAs = "h3", className }: WorkflowDiagramProps) {
  const Title = titleAs;
  const count = workflow.steps.length;
  return (
    <figure className={cn("rounded-xl border border-border bg-bg p-5 sm:p-6", className)}>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <div>
          {Title ? <Title className="font-display text-lg font-semibold text-fg">{workflow.title}</Title> : null}
          {!compact ? <p className="mt-1 text-sm text-fg-muted">{workflow.scenario}</p> : null}
        </div>
        <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-fg-subtle">Illustrative workflow</span>
      </figcaption>
      <ol
        className={cn("mt-6 grid gap-0 lg:gap-0", count >= 6 ? "lg:grid-cols-6" : count === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4")}
        aria-label={`${workflow.title}: ${count} steps`}
      >
        {workflow.steps.map((step, index) => {
          const last = index === count - 1;
          return (
            <li key={step.label} className="relative flex lg:flex-col">
              {/* Connector: vertical rail on small screens, horizontal arrow on large screens. */}
              {!last ? (
                <>
                  <span aria-hidden="true" className="absolute bottom-0 left-[1.0625rem] top-9 w-px bg-border-strong lg:hidden" />
                  <span aria-hidden="true" className="absolute right-0 top-[1.0625rem] hidden h-px w-full translate-x-1/2 bg-border-strong lg:block" />
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 top-[0.8125rem] hidden h-2 w-2 rotate-45 border-r border-t border-fg-subtle lg:block"
                  />
                </>
              ) : null}
              <span
                aria-hidden="true"
                className={cn(
                  "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-medium",
                  step.kind === "human"
                    ? "border-human bg-human text-white"
                    : step.kind === "output"
                      ? "border-fg bg-fg text-bg"
                      : "border-border-strong bg-surface text-fg-muted",
                )}
              >
                {step.kind === "human" ? <Person className="h-4 w-4" /> : String(index + 1).padStart(2, "0")}
              </span>
              <div className={cn("ml-4 flex-1 pb-6 lg:ml-0 lg:mt-4 lg:pb-0 lg:pr-4", last && "pb-0")}>
                <div className={cn("rounded-lg border p-3.5", NODE_CLASSES[step.kind])}>
                  <span className={cn("block font-mono text-[0.6875rem] font-medium uppercase tracking-[0.1em]", KIND_TEXT[step.kind])}>
                    <span className="sr-only">Step {index + 1}, </span>
                    {STEP_KIND_LABEL[step.kind]}
                  </span>
                  <span className="mt-1.5 block font-display text-[0.9375rem] font-semibold leading-snug text-fg">{step.label}</span>
                  {!compact ? <span className="mt-1.5 block text-sm leading-relaxed text-fg-muted">{step.detail}</span> : null}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

/** Key to the node types used across all diagrams. */
export function DiagramLegend({ className }: { className?: string }) {
  const kinds: StepKind[] = ["trigger", "ai", "system", "human", "output"];
  return (
    <ul className={cn("flex flex-wrap gap-x-5 gap-y-2 text-xs text-fg-muted", className)} aria-label="Diagram key">
      {kinds.map((kind) => (
        <li key={kind} className="inline-flex items-center gap-2">
          <span aria-hidden="true" className={cn("h-3 w-3 rounded-sm border", NODE_CLASSES[kind], kind === "human" && "bg-human")} />
          {STEP_KIND_LABEL[kind]}
        </li>
      ))}
    </ul>
  );
}
