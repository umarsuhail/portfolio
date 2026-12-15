"use client";
import Image, { type StaticImageData } from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";

const photos = [
  "/api/drive-image?id=1h1OwfyZbLOeKTl_MX_uXaN-egBHh9yfz",
  "/api/drive-image?id=1XsGsobPvZ9XznP9vEg3smCt2dRZtGbMC",
];

/** Photos from Drive; falls back to the local portrait if Drive can't be reached. */
export function Gallery({ fallback }: { fallback: StaticImageData }) {
  const [i, setI] = useState(0);
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const img = useRef<HTMLImageElement>(null);
  // An image that failed before hydration never fires onError, so check it once mounted.
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed((f) => ({ ...f, [i]: true }));
  }, [i]);
  const go = (d: number) => setI((n) => (n + d + photos.length) % photos.length);
  return (
    <Card variant="glow" className="relative mx-auto w-full max-w-sm overflow-hidden rounded-[2rem] p-2">
      {failed[i] ? (
        <Image src={fallback} alt="Umar Suhail" placeholder="blur" className="aspect-[4/5] w-full rounded-[1.6rem] object-cover" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- served by our own API route
        <img
          ref={img}
          src={photos[i]}
          alt={`Umar Suhail, photo ${i + 1}`}
          onError={() => setFailed((f) => ({ ...f, [i]: true }))}
          className="aspect-[4/5] w-full rounded-[1.6rem] object-cover"
        />
      )}
      <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-2">
        <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className="surface material-glass grid size-9 place-items-center rounded-full border">
          <ChevronLeft className="size-4" />
        </button>
        <span className="surface material-glass rounded-full border px-3 py-1 text-xs tabular-nums">
          {i + 1} / {photos.length}
        </span>
        <button type="button" aria-label="Next photo" onClick={() => go(1)} className="surface material-glass grid size-9 place-items-center rounded-full border">
          <ChevronRight className="size-4" />
        </button>
      </div>
    </Card>
  );
}
