"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock, MapPin, MessageCircle } from "lucide-react";
import { TourPackage } from "@/data/packages";
import { buildWhatsAppUrl } from "@/data/site-config";
import { useLanguage } from "./LanguageProvider";

export function PackageCard({ pkg }: { pkg: TourPackage }) {
  const { lang, t } = useLanguage();
  const title = lang === "ta" ? pkg.tamilTitle : pkg.title;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E5DFD3] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#F3EFE6]">
        <Image
          src={pkg.heroImage}
          alt={pkg.heroAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E33]/75 via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-2">
          <span className="rounded-full bg-[#0B1E33]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
            {pkg.category}
          </span>
          {pkg.badge ? (
            <span className="rounded-full bg-gradient-to-r from-[#EA580C] to-[#F59E0B] px-3 py-1 text-[11px] font-bold text-white shadow">
              {pkg.badge}
            </span>
          ) : null}
        </div>

        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Clock className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            {pkg.durationLabel}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 backdrop-blur-sm">
            <MapPin className="h-3 w-3 text-amber-300" aria-hidden="true" />
            {pkg.destinations.length} Stops
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-serif text-xl font-semibold leading-snug text-[#0B1E33] transition-colors group-hover:text-[#0D6E6E]">
          <Link href={`/packages/${pkg.slug}`}>{title}</Link>
        </h3>
        <p className="mt-1.5 text-sm text-[#475569]">{pkg.subtitle}</p>

        <ul className="mt-4 space-y-1.5 text-xs text-[#0F172A]/85">
          {pkg.highlights.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D6E6E]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto border-t border-[#E5DFD3] pt-4">
          <div className="flex items-end justify-between gap-2">
            <div>
              <span className="block text-[11px] font-medium uppercase tracking-wider text-[#475569]">
                {t.common.startingFrom}
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-2xl font-bold text-[#0B1E33]">
                  ₹{pkg.startingPrice.toLocaleString("en-IN")}
                </span>
                <span className="text-xs text-slate-400 line-through">
                  ₹{pkg.originalPrice.toLocaleString("en-IN")}
                </span>
              </div>
              <span className="text-[11px] text-[#475569]">{t.common.perPerson}</span>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={buildWhatsAppUrl(
                  `Namaskaram! I want to book the "${pkg.title}" (${pkg.durationLabel}) starting at ₹${pkg.startingPrice}. Please share details.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Book ${pkg.title} on WhatsApp`}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#D97706] px-3.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-105"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {t.common.bookNow}
              </a>
              <Link
                href={`/packages/${pkg.slug}`}
                aria-label={`View itinerary for ${pkg.title}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5DFD3] bg-[#FBF9F5] text-[#0B1E33] transition hover:border-[#0D6E6E] hover:bg-[#0D6E6E] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
