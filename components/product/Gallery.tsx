"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState({ x: 50, y: 50, on: false });
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoom({ x, y, on: true });
  };

  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row">
      {/* thumbnails */}
      <div className="flex gap-3 sm:flex-col">
        {images.map((img, i) => (
          <button
            key={i}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            className={cn(
              "relative h-20 w-20 shrink-0 overflow-hidden rounded-md border-2 bg-surface transition-colors",
              active === i ? "border-brand" : "border-line hover:border-brand/50"
            )}
          >
            <Image src={img} alt={`${alt} view ${i + 1}`} fill sizes="80px" className="object-cover p-1" />
          </button>
        ))}
      </div>

      {/* main image with zoom */}
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setZoom((z) => ({ ...z, on: false }))}
        className="relative aspect-square flex-1 cursor-zoom-in overflow-hidden rounded-lg bg-surface"
      >
        <Image
          src={images[active]}
          alt={alt}
          fill
          priority
          sizes="(max-width:1024px) 100vw, 560px"
          className={cn(
            "object-cover p-4 transition-transform duration-200",
            zoom.on && "scale-[1.8] p-0"
          )}
          style={
            zoom.on
              ? { transformOrigin: `${zoom.x}% ${zoom.y}%` }
              : undefined
          }
        />
      </div>
    </div>
  );
}
