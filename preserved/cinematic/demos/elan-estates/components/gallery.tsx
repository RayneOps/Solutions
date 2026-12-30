"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import type { PropertyPhoto } from "../lib/properties";

export function Gallery({ name, photos }: { name: string; photos: PropertyPhoto[] }) {
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const photo = photos[active];
  const move = (direction: number) => setActive((current) => (current + direction + photos.length) % photos.length);
  const count = <span className="gallery-count" aria-live="polite">{String(active + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span>;

  return <div className="gallery">
    <figure>
      <div className="gallery-image">
        <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 94vw, 85vw" />
        <button ref={opener} type="button" className="icon-button expand-gallery" aria-label="Open image lightbox" onClick={() => dialog.current?.showModal()}><Maximize2 size={19} aria-hidden /></button>
      </div>
      <figcaption className="gallery-controls">
        <span>{photo.caption}</span>
        <div><button type="button" className="icon-button" aria-label="Previous gallery image" onClick={() => move(-1)}><ArrowLeft size={19} aria-hidden /></button>{count}<button type="button" className="icon-button" aria-label="Next gallery image" onClick={() => move(1)}><ArrowRight size={19} aria-hidden /></button></div>
      </figcaption>
    </figure>
    <div className="gallery-thumbnails" aria-label="Choose a gallery image">
      {photos.map((item, index) => <button key={item.src} type="button" aria-label={item.caption} aria-pressed={active === index} onClick={() => setActive(index)}><Image src={item.src} alt="" fill sizes="120px" /></button>)}
    </div>
    <dialog ref={dialog} className="lightbox" aria-label={`${name} image gallery`} onClose={() => opener.current?.focus()} onClick={(event) => {
      if (event.target === event.currentTarget) dialog.current?.close();
    }} onKeyDown={(event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }
    }}>
      <div className="lightbox-content">
        <button type="button" className="icon-button lightbox-close" aria-label="Close lightbox" onClick={() => dialog.current?.close()}><X size={22} aria-hidden /></button>
        <div className="lightbox-image"><Image src={photo.src} alt={photo.alt} fill sizes="95vw" /></div>
        <div className="gallery-controls"><span>{photo.caption}</span><div><button type="button" className="icon-button" aria-label="Previous lightbox image" onClick={() => move(-1)}><ArrowLeft size={19} aria-hidden /></button>{count}<button type="button" className="icon-button" aria-label="Next lightbox image" onClick={() => move(1)}><ArrowRight size={19} aria-hidden /></button></div></div>
      </div>
    </dialog>
  </div>;
}
