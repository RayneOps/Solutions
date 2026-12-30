'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import type { Photo } from '../data/projects';
import { Arrow, Photograph } from './visuals';

export function Gallery({ images, title }: { images: Photo[]; title: string }) {
  const [index, setIndex] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const active = images[index];

  function step(direction: number) {
    setIndex((current) => (current + direction + images.length) % images.length);
  }

  function handleKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowRight' ? 1 : -1);
    }
  }

  return (
    <>
      <div className="gallery-grid">
        {images.map((image, i) => (
          <button key={image.src} type="button" className="gallery-thumb" data-reveal
            aria-label={`Enlarge image ${i + 1}: ${image.alt}`}
            onClick={(event) => {
              trigger.current = event.currentTarget;
              setIndex(i);
              modal.current?.showModal();
            }}>
            <Photograph image={image} />
            <span className="gallery-open"><Arrow diagonal /></span>
          </button>
        ))}
      </div>
      <dialog ref={modal} className="lightbox" aria-label={`${title} image viewer`}
        onKeyDown={handleKeys} onClose={() => trigger.current?.focus()}
        onClick={(event) => { if (event.target === event.currentTarget) modal.current?.close(); }}>
        <div className="lightbox-panel">
          <div className="lightbox-top">
            <span className="eyebrow">{title}</span>
            <button type="button" className="lightbox-button" onClick={() => modal.current?.close()} aria-label="Close image viewer">×</button>
          </div>
          <Photograph image={active} className="lightbox-photo" sizes="95vw" />
          <div className="lightbox-caption">
            <button type="button" className="lightbox-button" onClick={() => step(-1)} aria-label="Previous image"><Arrow left /></button>
            <p aria-live="polite"><span>{index + 1} / {images.length}</span> {active.alt}</p>
            <button type="button" className="lightbox-button" onClick={() => step(1)} aria-label="Next image"><Arrow /></button>
          </div>
        </div>
      </dialog>
    </>
  );
}
