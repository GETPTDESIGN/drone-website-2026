"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type ViewerPhoto = { src: string; alt: string; caption?: string };

// Pop-up photo viewer shared by the photo grids. Call open(i) from a photo's click handler
// and render `viewer` once next to the grid. Arrow keys step through, Esc or a click outside closes.
export function usePhotoViewer(photos: ViewerPhoto[]) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);

  const open = (i: number) => {
    setCurrent(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = (d: number) => setCurrent((c) => (c + d + photos.length) % photos.length);

  const photo = photos[current];
  const viewer = photo ? (
    <dialog
      ref={dialogRef}
      aria-label="Photo viewer"
      onClick={(e) => e.target === e.currentTarget && close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/85"
    >
      <div className="relative">
        <Image
          src={photo.src}
          alt={photo.alt}
          width={1440}
          height={1440}
          sizes="90vw"
          className="h-auto max-h-[85vh] w-auto max-w-[92vw]"
        />
        <button
          type="button"
          onClick={close}
          aria-label="Close photo"
          className="absolute right-2 top-2 bg-black/60 p-2 text-white hover:bg-black"
        >
          <X size={24} />
        </button>
        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 p-2 text-white hover:bg-black"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 p-2 text-white hover:bg-black"
            >
              <ChevronRight size={28} />
            </button>
          </>
        )}
        <p className="absolute bottom-2 left-2 bg-black/60 px-2 py-1 font-mono text-xs text-white">
          {current + 1} / {photos.length}
          {photo.caption && <span className="ml-2">· {photo.caption}</span>}
        </p>
      </div>
    </dialog>
  ) : null;

  return { open, viewer };
}
