"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, MapPin, X } from "lucide-react";
import { GalleryItem } from "@/data/site-content";

interface GalleryLightboxProps {
  items: GalleryItem[];
  columnsClass?: string;
}

export function GalleryLightbox({
  items,
  columnsClass = "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
}: GalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    const onClose = () => {
      dialog.returnValue = "";
      setActiveIndex(null);
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
      dialog.removeEventListener("close", onClose);
    };
  }, []);

  const currentItem = activeIndex !== null ? items[activeIndex] : null;

  const goPrev = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % items.length);
  };

  return (
    <>
      <div className={`grid gap-4 ${columnsClass}`}>
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Open photo: ${item.title}`}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E5DFD3] bg-[#F3EFE6] text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E33]/85 via-[#0B1E33]/15 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
            <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100">
              <Expand className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
              <p className="line-clamp-1 font-serif text-sm font-semibold sm:text-base">
                {item.title}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[11px] text-amber-200">
                <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.location}</span>
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Native <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="lightbox-title"
        className="m-auto w-[calc(100%-1.5rem)] max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#0B1E33] p-0 text-white shadow-2xl"
      >
        {currentItem ? (
          <div>
            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={currentItem.src}
                alt={currentItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                autoFocus
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition hover:bg-black/80"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              {items.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition hover:bg-black/80"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition hover:bg-black/80"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
              <div>
                <h1 id="lightbox-title" className="font-serif text-lg font-semibold text-white">
                  {currentItem.title}
                </h1>
                <p className="text-xs text-amber-300">{currentItem.location}</p>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-300">
                {(activeIndex ?? 0) + 1} / {items.length}
              </span>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
