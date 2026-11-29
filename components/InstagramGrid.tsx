"use client";

import Image from "next/image";
import { usePhotoViewer } from "@/components/PhotoViewer";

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

  const { open, viewer } = usePhotoViewer(shown);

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

      {viewer}
    </div>
  );
}
