import type { SVGProps } from "react";

import type { Service } from "@/lib/data/services";

type IconProps = SVGProps<SVGSVGElement>;

function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </Svg>
  );
}

export function Check(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Svg>
  );
}

export function Person(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c1.2-3.6 3.8-5.5 7-5.5s5.8 1.9 7 5.5" />
    </Svg>
  );
}

export function Shield(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 3 5 6v5.5c0 4.3 2.9 8 7 9.5 4.1-1.5 7-5.2 7-9.5V6z" />
      <path d="m9 12 2 2 4-4" />
    </Svg>
  );
}

export function Plus(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 5v14M5 12h14" />
    </Svg>
  );
}

export function Play(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function Menu(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  );
}

export function Close(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Svg>
  );
}

/** One line glyph per service category. Abstract and geometric: no robots, no chat bubbles with faces. */
export function ServiceGlyph({ glyph, ...props }: IconProps & { glyph: Service["glyph"] }) {
  switch (glyph) {
    case "enquiry":
      return (
        <Svg {...props}>
          <path d="M4 5h16v10H10l-4 4v-4H4z" />
          <path d="M8 9h8M8 12h5" />
        </Svg>
      );
    case "agent":
      return (
        <Svg {...props}>
          <circle cx="5" cy="12" r="2" />
          <circle cx="12" cy="6" r="2" />
          <circle cx="12" cy="18" r="2" />
          <circle cx="19" cy="12" r="2" />
          <path d="M6.6 10.8 10.4 7.2M6.6 13.2l3.8 3.6M13.6 7.2l3.8 3.6M13.6 16.8l3.8-3.6" />
        </Svg>
      );
    case "integration":
      return (
        <Svg {...props}>
          <rect x="3" y="4" width="7" height="7" rx="1.5" />
          <rect x="14" y="13" width="7" height="7" rx="1.5" />
          <path d="M10 7.5h3.5a2 2 0 0 1 2 2V13M14 16.5h-3.5a2 2 0 0 1-2-2V11" />
        </Svg>
      );
    case "document":
      return (
        <Svg {...props}>
          <path d="M6 3h8l4 4v14H6z" />
          <path d="M14 3v4h4M9 12h6M9 15h6M9 18h3" />
        </Svg>
      );
    case "workplace":
      return (
        <Svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="m7.5 9 1.5 1.5L12 7.5M14 9h3M7.5 15l1.5 1.5 3-3M14 15h3" />
        </Svg>
      );
    case "custom":
      return (
        <Svg {...props}>
          <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z" />
          <path d="M12 12 20 7.5M12 12v9M12 12 4 7.5" />
        </Svg>
      );
  }
}
