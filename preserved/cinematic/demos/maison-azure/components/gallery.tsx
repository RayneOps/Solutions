'use client';

import { useEffect, useRef, useState } from 'react';
import type { Photo } from '../lib/content';
import { Picture } from './editorial';

export function Gallery({ images, filterable = false }: { images: Photo[]; filterable?: boolean }) {
  const [category, setCategory] = useState('All');
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const shown = category === 'All' ? images : images.filter((image) => image.category === category);
  const categories = ['All', ...new Set(images.map((image) => image.category))];
  const current = active === null ? undefined : shown[active];
  useEffect(() => {
    const element = dialog.current;
    if (active !== null && element && !element.open) element.showModal();
  }, [active]);

  function move(direction: number) {
    setActive((index) => index === null ? null : (index + direction + shown.length) % shown.length);
  }

  return <div className="gallery">
    {filterable && <div className="filter-chips gallery-filters" aria-label="Gallery categories">{categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>}
    <div className={`gallery-grid ${filterable ? 'gallery-editorial' : ''}`}>
      {shown.map((photo, index) => <button className="gallery-item" key={photo.file} type="button" aria-label={`Open ${photo.title}`} onClick={(event) => { opener.current = event.currentTarget; setActive(index); }}>
        <Picture photo={photo} sizes="(min-width: 700px) 48vw, 100vw" /><span aria-hidden="true">+</span><span className="gallery-caption">{photo.title}</span>
      </button>)}
    </div>
    <dialog className="lightbox" ref={dialog} aria-label="Photo lightbox" onClose={() => { setActive(null); opener.current?.focus(); }}
      onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}
      onKeyDown={(event) => { if (event.key === 'ArrowRight') move(1); if (event.key === 'ArrowLeft') move(-1); }}>
      {current && <div className="lightbox-inner">
        <button type="button" className="lightbox-close" aria-label="Close photo" onClick={() => dialog.current?.close()}>×</button>
        <div className="lightbox-photo"><Picture photo={current} sizes="95vw" /></div>
        <div className="lightbox-controls">
          <button type="button" aria-label="Previous photo" disabled={shown.length < 2} onClick={() => move(-1)}>←</button>
          <p aria-live="polite">{current.title} <small>{Number(active) + 1} / {shown.length}</small></p>
          <button type="button" aria-label="Next photo" disabled={shown.length < 2} onClick={() => move(1)}>→</button>
        </div>
      </div>}
    </dialog>
  </div>;
}
