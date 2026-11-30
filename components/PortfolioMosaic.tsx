"use client";

import Image from "next/image";
import { usePhotoViewer } from "@/components/PhotoViewer";

// position: which part of the photo stays in view when the tile crops it, e.g. "25% center".
type MosaicPhoto = { src: string; alt: string; position?: string };

// Staggered mosaic for exactly 12 photos on a 6×4 grid of square cells (tablet and up), no gaps:
//   A A B C C D
//   A A E E F G
//   H H E E I I
//   J K K L I I
// Order of photos = A..L: A, E and I are large squares stepping down diagonally,
// C, H and K are wide (2:1, good for panoramas), the rest are small squares.
// On phones it falls back to two columns with the large photos (and K) full width.
const MOSAIC = [
  { area: "col-span-2 md:col-start-1 md:row-start-1 md:row-span-2", sizes: "(min-width: 768px) 33vw, 100vw" }, // A large
  { area: "md:col-start-3 md:row-start-1", sizes: "(min-width: 768px) 17vw, 50vw" }, // B
  { area: "md:col-start-4 md:row-start-1 md:col-span-2", sizes: "(min-width: 768px) 33vw, 50vw" }, // C wide
  { area: "md:col-start-6 md:row-start-1", sizes: "(min-width: 768px) 17vw, 50vw" }, // D
  { area: "col-span-2 md:col-start-3 md:row-start-2 md:row-span-2", sizes: "(min-width: 768px) 33vw, 100vw" }, // E large
  { area: "md:col-start-5 md:row-start-2", sizes: "(min-width: 768px) 17vw, 50vw" }, // F
  { area: "md:col-start-6 md:row-start-2", sizes: "(min-width: 768px) 17vw, 50vw" }, // G
  { area: "md:col-start-1 md:row-start-3 md:col-span-2", sizes: "(min-width: 768px) 33vw, 50vw" }, // H wide
  { area: "col-span-2 md:col-start-5 md:row-start-3 md:row-span-2", sizes: "(min-width: 768px) 33vw, 100vw" }, // I large
  { area: "md:col-start-1 md:row-start-4", sizes: "(min-width: 768px) 17vw, 50vw" }, // J
  { area: "col-span-2 md:col-start-2 md:row-start-4", sizes: "(min-width: 768px) 33vw, 100vw" }, // K wide
  { area: "md:col-start-4 md:row-start-4", sizes: "(min-width: 768px) 17vw, 50vw" }, // L
];

const SHAPE = ["large", "small", "wide", "small", "large", "small", "small", "wide", "large", "small", "wide", "small"];

// No captions on the page; tapping a photo opens it larger in the shared viewer.
// A `null` entry shows a striped placeholder in that spot until a photo is added.
export default function PortfolioMosaic({ photos }: { photos: (MosaicPhoto | null)[] }) {
  const tiles = MOSAIC.map((_, i) => photos[i] ?? null);
  const shown = tiles.filter((p): p is MosaicPhoto => p !== null).map(({ src, alt }) => ({ src, alt }));
  const { open, viewer } = usePhotoViewer(shown);

  let viewerIndex = 0;
  return (
    <>
      <div className="grid grid-flow-row-dense grid-cols-2 gap-2 md:aspect-[3/2] md:grid-cols-6 md:grid-rows-4">
        {tiles.map((photo, i) => {
          const cell = `relative aspect-[4/3] overflow-hidden md:aspect-auto ${MOSAIC[i].area}`;
          if (!photo) {
            return (
              <div
                key={`slot-${i}`}
                className={`${cell} placeholder-stripes flex flex-col items-center justify-center gap-1 border-2 border-dashed border-red/60 p-2 text-center font-mono text-[11px] uppercase tracking-wider text-red`}
              >
                <span>Photo {String.fromCharCode(65 + i)}</span>
                <span className="normal-case text-muted">{SHAPE[i]}</span>
              </div>
            );
          }
          const v = viewerIndex++;
          return (
            <button
              key={photo.src}
              type="button"
              onClick={() => open(v)}
              aria-label={`View larger: ${photo.alt}`}
              className={`${cell} group cursor-zoom-in bg-mist`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={MOSAIC[i].sizes}
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                style={photo.position ? { objectPosition: photo.position } : undefined}
              />
            </button>
          );
        })}
      </div>
      {viewer}
    </>
  );
}
