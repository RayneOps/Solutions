import type { CSSProperties } from "react";

/** Splits a sentence so CSS can light it word by word from the parent Scene's --p. */
export function Words({ text, accent = [] }: { text: string; accent?: string[] }) {
  const words = text.split(" ");
  return (
    <span className="words" style={{ "--n": words.length } as CSSProperties}>
      {words.map((w, i) => (
        <span key={i} className={accent.includes(w) ? "word accent" : "word"} style={{ "--i": i } as CSSProperties}>
          {w}{" "}
        </span>
      ))}
    </span>
  );
}
