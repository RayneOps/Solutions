import type { ServiceSlug } from "@/lib/data/services";

/**
 * planned: described, not yet recorded.
 * in-preparation: being built or recorded. Not watchable.
 * available: a real recording exists, has been checked, and `video` + `verifiedAt` are set.
 */
export type DemoStatus = "planned" | "in-preparation" | "available";

export type DemoVideo =
  | {
      provider: "youtube";
      /** The 11-character YouTube video id. Embedded through youtube-nocookie.com only. */
      videoId: string;
      title: string;
      durationLabel?: string;
    }
  | {
      provider: "vimeo";
      /** Numeric Vimeo id. Embedded with do-not-track enabled. */
      videoId: string;
      title: string;
      durationLabel?: string;
    }
  | {
      provider: "file";
      /** Path under /public (for example /media/demos/x.mp4) or an https URL. */
      src: string;
      mimeType: "video/mp4" | "video/webm";
      title: string;
      /** WebVTT caption tracks. At least one is required for a self-hosted file to be watchable. */
      captions: { src: string; srclang: string; label: string }[];
      durationLabel?: string;
    };

export interface Demonstration {
  id: string;
  serviceSlug: ServiceSlug;
  title: string;
  description: string;
  businessScenario: string;
  /** What the demonstration is intended to show. Phrased as intent until the demo is available. */
  proves: string[];
  /** Technologies used. Leave empty until the demo is built; do not list planned technology as fact. */
  technologies: string[];
  status: DemoStatus;
  video?: DemoVideo;
  thumbnail?: { src: string; alt: string };
  /** ISO date on which the owner confirmed the recording shows a working system. */
  verifiedAt?: string;
  /** Defaults to /contact?service=<serviceSlug>. */
  ctaHref?: string;
}
