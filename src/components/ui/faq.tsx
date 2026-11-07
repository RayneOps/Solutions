import { Plus } from "@/components/ui/icons";

/** Native disclosure widgets: keyboard and screen-reader accessible without JavaScript. */
export function Faq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-left font-display text-lg font-medium text-fg hover:text-accent">
            <span>{item.question}</span>
            <Plus className="mt-1 h-5 w-5 shrink-0 text-fg-muted transition-transform duration-200 group-open:rotate-45" />
          </summary>
          <p className="max-w-3xl pb-6 pr-10 text-base leading-relaxed text-fg-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
