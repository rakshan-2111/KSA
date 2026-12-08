"use client";

import React, { useMemo, useState } from "react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/site-content";
import { GalleryLightbox } from "./GalleryLightbox";
import { PageTransition } from "./PageTransition";

type GalleryFilter = "All" | GalleryItem["category"];
const FILTERS: GalleryFilter[] = ["All", "Kanyakumari", "Kerala", "Temples", "Fleet"];

export function GalleryClient() {
  const [filter, setFilter] = useState<GalleryFilter>("All");

  const visibleItems = useMemo(() => {
    if (filter === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <PageTransition>
      <section className="bg-gradient-to-br from-[#0B1E33] via-[#103854] to-[#0D6E6E] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
            Visual Postcards
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">
            South India Travel Gallery
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            Click any photograph to open the full-screen lightbox view across Kanyakumari sunrises, Kerala backwaters, ancient temples, and our touring fleet.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter gallery photos"
        >
          {FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                filter === cat
                  ? "bg-[#0B1E33] text-white shadow-sm"
                  : "border border-[#E5DFD3] bg-white text-[#0F172A] hover:bg-[#F3EFE6]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <GalleryLightbox
          items={visibleItems}
          columnsClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        />
      </section>
    </PageTransition>
  );
}
