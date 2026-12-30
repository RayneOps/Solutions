export const EVENT_NAMES = [
  "page_view",
  "cta_click",
  "research_start",
  "research_complete",
  "beta_start",
  "beta_submit",
  "guide_open",
  "guide_message",
] as const;
export type EventName = (typeof EVENT_NAMES)[number];

export type Attribution = {
  source?: string;
  medium?: string;
  campaign?: string;
  term?: string;
  content?: string;
  referrerHost?: string;
  landingPath?: string;
};
