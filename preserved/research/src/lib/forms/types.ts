export type Option = { value: string; label: string };

type Base = {
  name: string;
  label: string;
  hint?: string;
  required?: boolean;
  /** Show this field only when another answer matches. */
  showIf?: { field: string; equals?: string; includes?: string; notEquals?: string };
};

export type Field =
  | (Base & { type: "text" | "email" | "url"; placeholder?: string; maxLength?: number; autoComplete?: string })
  | (Base & { type: "textarea"; placeholder?: string; maxLength?: number; minLength?: number })
  | (Base & { type: "select" | "radio" | "multi"; options: Option[]; maxSelected?: number })
  | (Base & { type: "consent"; short: string });

export type Step = { id: string; title: string; intro?: string; fields: Field[] };

export type FormConfig = {
  id: "research" | "beta";
  steps: Step[];
};

export type Answers = Record<string, string | string[] | boolean | undefined>;
