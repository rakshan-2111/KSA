import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, MapPin, MessageCircle, Sparkles } from "lucide-react";
import {
  BEYOND_DESTINATIONS,
  KANYAKUMARI_ATTRACTIONS,
} from "@/data/destinations";
import { buildWhatsAppUrl } from "@/data/site-config";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Destinations — Kanyakumari, Tamil Nadu & Kerala Travel Guide",
  description:
    "Explore Vivekananda Rock, Thiruvalluvar Statue, Padmanabhapuram Palace, Madurai, Rameswaram, Munnar, Alleppey, Kovalam, Kodaikanal & Thekkady.",
};

export default function DestinationsPage() {
  return (
    <PageTransition>
      <section className="bg-gradient-to-br from-[#0B1E33] via-[#103854] to-[#0D6E6E] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
            Destination Guides
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">
            Kanyakumari &amp; Southern India Circuits
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            Plan your route from India&apos;s southernmost confluence to ancient temple cities, misty Western Ghats tea estates, and tranquil Kerala backwaters.
          </p>
        </div>
      </section>

      {/* Local Kanyakumari Landmarks */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#EA580C]">
              Cape Comorin Circuit
            </span>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#0B1E33]">
              Must-Visit Places in Kanyakumari District
            </h2>
          </div>
          <Link
            href="/packages/kanyakumari-sunrise-heritage-day-tour"
            className="rounded-full bg-[#0B1E33] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0D6E6E]"
          >
            Book 1-Day Kanyakumari Tour (₹2,499)
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {KANYAKUMARI_ATTRACTIONS.map((spot) => (
            <article
              key={spot.id}
              className="overflow-hidden rounded-3xl border border-[#E5DFD3] bg-white shadow-sm"
            >
              <div className="relative aspect-[16/10] bg-[#F3EFE6]">
                <Image
                  src={spot.image}
                  alt={spot.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#0B1E33]">
                  {spot.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-serif text-xl font-semibold text-[#0B1E33]">
                  {spot.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#0D6E6E]">
                  {spot.distanceFromCenter} • {spot.bestTime}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {spot.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Beyond Kanyakumari */}
      <section className="bg-[#F3EFE6] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D6E6E]">
            Outstation &amp; Multi-Day Tours
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-[#0B1E33]">
            Tamil Nadu &amp; Kerala Destinations from Kanyakumari
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {BEYOND_DESTINATIONS.map((dest) => (
              <article
                key={dest.slug}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#E5DFD3] bg-white shadow-sm sm:flex-row"
              >
                <div className="relative aspect-[4/3] shrink-0 bg-[#0B1E33] sm:aspect-auto sm:w-52">
                  <Image
                    src={dest.image}
                    alt={dest.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 220px"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0B1E33]/85 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    {dest.state}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-2xl font-semibold text-[#0B1E33]">
                    {dest.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#EA580C]">
                    {dest.tagline}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-[#475569]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#0D6E6E]" aria-hidden="true" />
                      {dest.distanceFromKk} ({dest.driveTime})
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#0D6E6E]" aria-hidden="true" />
                      {dest.idealStay}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                      {dest.bestSeason}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {dest.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {dest.highlights.map((h) => (
                      <span
                        key={h}
                        className="inline-flex items-center gap-1 rounded-full bg-[#FBF9F5] px-2.5 py-1 text-[11px] font-medium text-[#0F172A] ring-1 ring-[#E5DFD3]"
                      >
                        <Sparkles className="h-2.5 w-2.5 text-[#EA580C]" aria-hidden="true" />
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-4">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Kanya and SA Travels! Please share tour package & cab options for ${dest.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0B1E33] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0D6E6E]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Plan {dest.name} Trip
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
