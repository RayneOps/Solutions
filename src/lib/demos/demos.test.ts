import { describe, expect, it } from "vitest";

import { SERVICE_SLUGS } from "@/lib/data/services";
import { demoCtaHref, demonstrations, displayStatus, upcomingDemos, watchableDemos } from "@/lib/demos/demonstrations";
import type { Demonstration } from "@/lib/demos/types";
import { embedUrl, isValidVideo, isWatchable, youtubeIdFromUrl } from "@/lib/demos/video";

const base: Demonstration = {
  id: "x",
  serviceSlug: "business-integrations",
  title: "T",
  description: "D",
  businessScenario: "S",
  proves: ["p"],
  technologies: [],
  status: "planned",
};
const youtube = { provider: "youtube" as const, videoId: "dQw4w9WgXcQ", title: "Demo" };

describe("demonstration content", () => {
  it("has exactly one entry per service, with unique ids", () => {
    expect(demonstrations.map((demo) => demo.serviceSlug).sort()).toEqual([...SERVICE_SLUGS].sort());
    expect(new Set(demonstrations.map((demo) => demo.id)).size).toBe(demonstrations.length);
  });

  it("publishes no demonstration until one is genuinely verified", () => {
    // Update this test deliberately when the first real demonstration is added.
    expect(watchableDemos()).toHaveLength(0);
    expect(upcomingDemos()).toHaveLength(6);
    for (const demo of demonstrations) {
      expect(demo.status).not.toBe("available");
      expect(demo.video).toBeUndefined();
      expect(demo.thumbnail).toBeUndefined();
      expect(demo.technologies).toEqual([]);
    }
  });

  it("links every request CTA to the matching preselected enquiry", () => {
    for (const demo of demonstrations) expect(demoCtaHref(demo)).toBe(`/contact?service=${demo.serviceSlug}`);
  });
});

describe("isWatchable", () => {
  it("requires available status, a valid video and a verification date", () => {
    expect(isWatchable({ ...base, status: "available", video: youtube, verifiedAt: "2026-12-01" })).toBe(true);
    expect(isWatchable({ ...base, status: "planned", video: youtube, verifiedAt: "2026-12-01" })).toBe(false);
    expect(isWatchable({ ...base, status: "in-preparation", video: youtube, verifiedAt: "2026-12-01" })).toBe(false);
    expect(isWatchable({ ...base, status: "available", video: youtube })).toBe(false);
    expect(isWatchable({ ...base, status: "available", verifiedAt: "2026-12-01" })).toBe(false);
    expect(isWatchable({ ...base, status: "available", video: { ...youtube, videoId: "bad" }, verifiedAt: "2026-12-01" })).toBe(false);
    expect(isWatchable({ ...base, status: "available", video: youtube, verifiedAt: "soon" })).toBe(false);
  });

  it("shows an unverified 'available' entry as in preparation", () => {
    expect(displayStatus({ ...base, status: "available" })).toBe("in-preparation");
    expect(displayStatus({ ...base, status: "planned" })).toBe("planned");
  });
});

describe("video references", () => {
  it("validates providers", () => {
    expect(isValidVideo({ provider: "vimeo", videoId: "76979871", title: "V" })).toBe(true);
    expect(isValidVideo({ provider: "vimeo", videoId: "abc", title: "V" })).toBe(false);
    expect(
      isValidVideo({ provider: "file", src: "/media/demo.mp4", mimeType: "video/mp4", title: "F", captions: [{ src: "/media/demo.en.vtt", srclang: "en", label: "English" }] }),
    ).toBe(true);
    expect(isValidVideo({ provider: "file", src: "/media/demo.mp4", mimeType: "video/mp4", title: "F", captions: [] })).toBe(false);
    expect(isValidVideo({ provider: "file", src: "http://insecure/x.mp4", mimeType: "video/mp4", title: "F", captions: [{ src: "/a.vtt", srclang: "en", label: "E" }] })).toBe(false);
    expect(isValidVideo({ provider: "file", src: "//evil.example/x.mp4", mimeType: "video/mp4", title: "F", captions: [{ src: "/a.vtt", srclang: "en", label: "E" }] })).toBe(false);
  });

  it("embeds YouTube through the privacy-enhanced domain only, without autoplay", () => {
    const url = embedUrl(youtube);
    expect(url.startsWith("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ")).toBe(true);
    expect(url).not.toMatch(/autoplay=1/);
    expect(embedUrl({ provider: "vimeo", videoId: "76979871", title: "V" })).toContain("dnt=1");
  });

  it("extracts ids from common YouTube URL forms", () => {
    expect(youtubeIdFromUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ")).toBe("dQw4w9WgXcQ");
    expect(youtubeIdFromUrl("https://youtu.be/dQw4w9WgXcQ")).toBe("dQw4w9WgXcQ");
    expect(youtubeIdFromUrl("https://www.youtube.com/shorts/dQw4w9WgXcQ")).toBe("dQw4w9WgXcQ");
    expect(youtubeIdFromUrl("https://evil.example/watch?v=dQw4w9WgXcQ")).toBeNull();
    expect(youtubeIdFromUrl("not a url")).toBeNull();
  });
});
