"use client";

import Image from "next/image";
import { usePhotoViewer, type ViewerPhoto } from "@/components/PhotoViewer";

// Portfolio grid of aerial stills: the first photo runs full width, the rest are 4:3.
// Photos zoom slightly on hover, and a click opens them larger in the shared viewer.
export default function AerialGallery({ photos }: { photos: (ViewerPhoto & { caption: string })[] }) {
  const { open, viewer } = usePhotoViewer(photos);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((p, i) => (
          <figure key={p.src} className={i === 0 ? "sm:col-span-2 lg:col-span-3" : ""}>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`View larger: ${p.alt}`}
              className={`group relative block w-full cursor-zoom-in overflow-hidden bg-mist ${
                i === 0 ? "aspect-[21/9]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes={i === 0 ? "(min-width: 1152px) 1104px, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
            <figcaption className="mt-2 font-mono text-xs text-muted">{p.caption}</figcaption>
          </figure>
        ))}
      </div>
      {viewer}
    </>
  );
}
