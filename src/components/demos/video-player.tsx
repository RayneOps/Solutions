"use client";

import Image from "next/image";
import { useState } from "react";

import { Play } from "@/components/ui/icons";
import type { DemoVideo } from "@/lib/demos/types";
import { embedUrl } from "@/lib/demos/video";

interface VideoPlayerProps {
  video: DemoVideo;
  thumbnail?: { src: string; alt: string };
}

/**
 * Nothing loads from the video provider until the visitor presses "Watch demo".
 * No autoplay: after the embed loads, the visitor starts playback with the provider's own controls.
 */
export function VideoPlayer({ video, thumbnail }: VideoPlayerProps) {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-obsidian">
        {thumbnail ? <Image src={thumbnail.src} alt={thumbnail.alt} fill className="object-cover opacity-80" sizes="(min-width: 1024px) 50vw, 100vw" /> : null}
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-glacier px-5 py-3 text-sm font-semibold text-obsidian shadow-md hover:bg-white"
          >
            <Play className="h-4 w-4" />
            Watch demo<span className="sr-only">: {video.title}</span>
            {video.durationLabel ? <span className="font-normal text-obsidian/70">· {video.durationLabel}</span> : null}
          </button>
        </div>
      </div>
    );
  }

  if (video.provider === "file") {
    return (
      <video controls preload="metadata" className="aspect-video w-full rounded-lg border border-border bg-obsidian" poster={thumbnail?.src}>
        <source src={video.src} type={video.mimeType} />
        {video.captions.map((track, index) => (
          <track key={track.src} kind="captions" src={track.src} srcLang={track.srclang} label={track.label} default={index === 0} />
        ))}
        Your browser does not support embedded video.
      </video>
    );
  }

  return (
    <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-obsidian">
      <iframe
        src={embedUrl(video)}
        title={video.title}
        className="absolute inset-0 h-full w-full"
        allow="encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        loading="lazy"
      />
    </div>
  );
}
