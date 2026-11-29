"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type GridPhoto = { src: string; alt: string };

// Mixed-shape mosaic for exactly 9 photos on a 4×4 square, filled with no gaps:
//   A A B C
//   A A B D
//   E E F G
//   H I I G
// Order of photos = A..I (A large, B and G tall, E and I wide, the rest small).
const MOSAIC = [
  { area: "col-start-1 row-start-1 col-span-2 row-span-2", sizes: "(min-width: 1024px) 25vw, 50vw" },
  { area: "col-start-3 row-start-1 row-span-2", sizes: "(min-width: 1024px) 12vw, 25vw" },
  { area: "col-start-4 row-start-1", sizes: "(min-width: 1024px) 12vw, 25vw" },
  { area: "col-start-4 row-start-2", sizes: "(min-width: 1024px) 12vw, 25vw" },
  { area: "col-start-1 row-start-3 col-span-2", sizes: "(min-width: 1024px) 25vw, 50vw" },
  { area: "col-start-3 row-start-3", sizes: "(min-width: 1024px) 12vw, 25vw" },
  { area: "col-start-4 row-start-3 row-span-2", sizes: "(min-width: 1024px) 12vw, 25vw" },
  { area: "col-start-1 row-start-4", sizes: "(min-width: 1024px) 12vw, 25vw" },
  { area: "col-start-2 row-start-4 col-span-2", sizes: "(min-width: 1024px) 25vw, 50vw" },
];

// Grid for Instagram photos. 9 photos use the mixed-shape mosaic above. Otherwise squares:
// 3 or 5 show one large plus smaller ones, 4 is 2×2, 6–8 are even rows. Tapping a photo opens it larger.
export default function InstagramGrid({ photos }: { photos: GridPhoto[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);

  const mosaic = photos.length === MOSAIC.length;
  const items = photos.length >= 3 ? photos.slice(0, mosaic ? 9 : 8) : Array.from({ length: 5 }, () => null);
  const shown = items.filter((p): p is GridPhoto => p !== null);
  const n = items.length;
  const cols = mosaic || n === 5 || n === 8 ? "grid-cols-4" : n === 4 ? "grid-cols-2" : "grid-cols-3";
  const featureFirst = n === 3 || n === 5;
  const cellShape = (i: number) =>
    mosaic ? MOSAIC[i].area : `aspect-square ${featureFirst && i === 0 ? "col-span-2 row-span-2" : ""}`;
  const cellSizes = (i: number) =>
    mosaic ? MOSAIC[i].sizes : featureFirst && i === 0 ? "(min-width: 1024px) 25vw, 50vw" : "(min-width: 1024px) 12vw, 25vw";

  const open = (i: number) => {
    setCurrent(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = (d: number) => setCurrent((c) => (c + d + shown.length) % shown.length);

  return (
    <div>
      <div className={`grid ${cols} gap-2 ${mosaic ? "aspect-square grid-rows-4" : ""}`}>
        {items.map((photo, i) => {
          const cell = `relative overflow-hidden bg-white/5 ${cellShape(i)}`;
          if (!photo) {
            return (
              <div key={i} className={cell}>
                <div className="placeholder-stripes flex h-full items-center justify-center border-2 border-dashed border-red/60 p-2 text-center font-mono text-[11px] uppercase tracking-wider text-red">
                  Instagram {i + 1}
                </div>
              </div>
            );
          }
          return (
            <button
              key={photo.src}
              type="button"
              onClick={() => open(i)}
              aria-label={`View larger: ${photo.alt}`}
              className={`${cell} group cursor-zoom-in`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={cellSizes(i)}
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          );
        })}
      </div>
      {photos.length < 3 && (
        <p className="mt-3 font-mono text-xs text-white/60">Add 3–8 photos to: website media/instagram</p>
      )}

      {shown.length > 0 && (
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
              src={shown[current].src}
              alt={shown[current].alt}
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
            {shown.length > 1 && (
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
              {current + 1} / {shown.length}
            </p>
          </div>
        </dialog>
      )}
    </div>
  );
}
