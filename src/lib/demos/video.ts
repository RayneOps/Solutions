import type { DemoVideo, Demonstration } from "@/lib/demos/types";

const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;
const VIMEO_ID = /^\d{6,12}$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function isSafeMediaPath(value: string): boolean {
  if (value.startsWith("/") && !value.startsWith("//")) return !value.includes("..");
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

/** Structural validity of a video reference. Does not prove the video exists; `verifiedAt` records that. */
export function isValidVideo(video: DemoVideo | undefined): video is DemoVideo {
  if (!video || !video.title?.trim()) return false;
  switch (video.provider) {
    case "youtube":
      return YOUTUBE_ID.test(video.videoId);
    case "vimeo":
      return VIMEO_ID.test(video.videoId);
    case "file":
      return (
        isSafeMediaPath(video.src) &&
        video.captions.length > 0 &&
        video.captions.every((track) => isSafeMediaPath(track.src) && track.src.endsWith(".vtt"))
      );
    default:
      return false;
  }
}

/**
 * The single rule that controls whether a "Watch demo" control may render.
 * All three must hold: status is available, the video reference is valid, and the owner recorded a verification date.
 */
export function isWatchable(demo: Demonstration): demo is Demonstration & { video: DemoVideo; verifiedAt: string } {
  return demo.status === "available" && isValidVideo(demo.video) && !!demo.verifiedAt && ISO_DATE.test(demo.verifiedAt);
}

export function embedUrl(video: Exclude<DemoVideo, { provider: "file" }>): string {
  if (video.provider === "youtube") {
    return `https://www.youtube-nocookie.com/embed/${video.videoId}?rel=0`;
  }
  return `https://player.vimeo.com/video/${video.videoId}?dnt=1`;
}

/** Extracts a YouTube id from a watch, share, embed or shorts URL. Helper for adding new demos. */
export function youtubeIdFromUrl(input: string): string | null {
  try {
    const url = new URL(input);
    const host = url.hostname.replace(/^www\./, "").replace(/^m\./, "");
    let id: string | null = null;
    if (host === "youtu.be") id = url.pathname.slice(1);
    else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      if (url.pathname === "/watch") id = url.searchParams.get("v");
      else {
        const match = url.pathname.match(/^\/(embed|shorts|live)\/([^/]+)/);
        id = match ? match[2] : null;
      }
    }
    return id && YOUTUBE_ID.test(id) ? id : null;
  } catch {
    return null;
  }
}
