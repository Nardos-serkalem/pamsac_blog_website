import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export type GalleryImage = { src: string; alt: string };

export function Gallery({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const active = index === null ? undefined : images[index];

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((img, i) => (
          <button
            key={img.src + i}
            onClick={() => setIndex(i)}
            className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-border/70"
            aria-label={`Open image: ${img.alt}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-background/40 opacity-0 transition-opacity group-hover:opacity-100" />
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-background/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setIndex(null)}
        >
          <button
            onClick={() => setIndex(null)}
            aria-label="Close gallery"
            className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-md border border-border text-foreground hover:text-primary"
          >
            <X className="size-5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIndex((v) => ((v ?? 0) - 1 + images.length) % images.length);
            }}
            aria-label="Previous image"
            className="absolute left-3 flex size-11 items-center justify-center rounded-full border border-border bg-card/70 text-foreground hover:text-primary"
          >
            <ChevronLeft className="size-5" />
          </button>
          <figure onClick={(e) => e.stopPropagation()} className="max-h-full max-w-4xl">
            <img
              src={active.src}
              alt={active.alt}
              className="max-h-[78vh] w-full rounded-lg object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-muted-foreground">
              {active.alt}
            </figcaption>
          </figure>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIndex((v) => ((v ?? 0) + 1) % images.length);
            }}
            aria-label="Next image"
            className="absolute right-3 flex size-11 items-center justify-center rounded-full border border-border bg-card/70 text-foreground hover:text-primary"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      )}
    </>
  );
}