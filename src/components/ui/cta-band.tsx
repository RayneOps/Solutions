import { ButtonLink } from "@/components/ui/button";
import { ArrowRight } from "@/components/ui/icons";

interface CtaBandProps {
  title: string;
  description: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}

export function CtaBand({ title, description, primary, secondary }: CtaBandProps) {
  return (
    <section className="theme-obsidian relative overflow-hidden" aria-labelledby="cta-heading">
      <div aria-hidden="true" className="bg-grid bg-grid-fade absolute inset-0 opacity-60" />
      <div className="container-page relative py-20 sm:py-24">
        <div className="max-w-3xl">
          <h2 id="cta-heading" className="balance-text font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            {title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-fg-muted">{description}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <ButtonLink href={primary.href} size="lg">
              {primary.label}
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            {secondary ? (
              <ButtonLink href={secondary.href} variant="secondary" size="lg">
                {secondary.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
