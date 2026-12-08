"use client";

import React, { useMemo, useState } from "react";
import { Filter, RotateCcw } from "lucide-react";
import { PackageCategory, TOUR_PACKAGES } from "@/data/packages";
import { PackageCard } from "./PackageCard";
import { PageTransition } from "./PageTransition";

type DurationFilter = "all" | "day" | "short" | "extended";

const CATEGORY_OPTIONS: { value: "all" | PackageCategory; label: string }[] = [
  { value: "all", label: "All Types" },
  { value: "family", label: "Family" },
  { value: "honeymoon", label: "Honeymoon" },
  { value: "pilgrimage", label: "Pilgrimage" },
  { value: "group", label: "Group" },
];

const DURATION_OPTIONS: { value: DurationFilter; label: string }[] = [
  { value: "all", label: "Any Duration" },
  { value: "day", label: "1-Day Sightseeing" },
  { value: "short", label: "2–3 Days" },
  { value: "extended", label: "4–7 Days" },
];

export function PackagesExplorer() {
  const [category, setCategory] = useState<"all" | PackageCategory>("all");
  const [duration, setDuration] = useState<DurationFilter>("all");

  const filtered = useMemo(() => {
    return TOUR_PACKAGES.filter((pkg) => {
      const catOk = category === "all" || pkg.category === category;
      let durOk = true;
      if (duration === "day") durOk = pkg.durationDays === 1;
      else if (duration === "short")
        durOk = pkg.durationDays >= 2 && pkg.durationDays <= 3;
      else if (duration === "extended") durOk = pkg.durationDays >= 4;
      return catOk && durOk;
    });
  }, [category, duration]);

  return (
    <PageTransition>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-[#0B1E33] via-[#103854] to-[#0D6E6E] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
            Kanyakumari • Tamil Nadu • Kerala
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">
            Curated Tour Packages
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            Filter by trip style or duration. Every package includes private AC transport from Kanyakumari, Nagercoil, Trivandrum, or Madurai with complete customization.
          </p>
        </div>
      </section>

      {/* Filters + Results */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="rounded-3xl border border-[#E5DFD3] bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Type Filter */}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by package type">
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D6E6E]">
                <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                Type:
              </span>
              {CATEGORY_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setCategory(opt.value)}
                  aria-pressed={category === opt.value}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    category === opt.value
                      ? "bg-[#0B1E33] text-white shadow-sm"
                      : "bg-[#F3EFE6] text-[#0F172A] hover:bg-[#E5DFD3]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Duration Filter */}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by duration">
              <span className="mr-1 text-xs font-bold uppercase tracking-wider text-[#475569]">
                Duration:
              </span>
              {DURATION_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setDuration(opt.value)}
                  aria-pressed={duration === opt.value}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                    duration === opt.value
                      ? "bg-[#EA580C] text-white shadow-sm"
                      : "border border-[#E5DFD3] bg-[#FBF9F5] text-[#0F172A] hover:bg-[#F3EFE6]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-6 text-sm font-medium text-[#475569]">
          Showing <span className="font-bold text-[#0B1E33]">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "tour package" : "tour packages"}
        </p>

        {filtered.length > 0 ? (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-[#E5DFD3] bg-white p-10 text-center">
            <p className="font-serif text-xl font-semibold text-[#0B1E33]">
              No packages match that exact combination.
            </p>
            <p className="mt-2 text-sm text-[#475569]">
              Try resetting the filters or message us on WhatsApp for a custom itinerary.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                setDuration("all");
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0D6E6E] px-5 py-2.5 text-sm font-semibold text-white"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </PageTransition>
  );
}
