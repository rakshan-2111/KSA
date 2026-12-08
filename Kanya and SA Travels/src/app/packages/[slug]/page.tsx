import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
  Utensils,
  BedDouble,
  XCircle,
} from "lucide-react";
import { getPackageBySlug, TOUR_PACKAGES } from "@/data/packages";
import { PackageEnquiryForm } from "@/components/PackageEnquiryForm";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { PageTransition } from "@/components/PageTransition";

export async function generateStaticParams() {
  return TOUR_PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) return { title: "Package Not Found" };

  return {
    title: pkg.title,
    description: pkg.overview,
    openGraph: {
      title: `${pkg.title} | Kanya and SA Travels`,
      description: pkg.subtitle,
      images: [{ url: pkg.heroImage, alt: pkg.heroAlt }],
    },
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) {
    notFound();
  }

  const galleryItems = pkg.gallery.map((g, i) => ({
    id: `${pkg.slug}-img-${i}`,
    title: pkg.title,
    location: pkg.destinations[i % pkg.destinations.length] || "South India",
    category: "Kanyakumari" as const,
    src: g.src,
    alt: g.alt,
  }));

  return (
    <PageTransition>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#0B1E33] py-14 text-white sm:py-20">
        <Image
          src={pkg.heroImage}
          alt={pkg.heroAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E33] via-[#0B1E33]/75 to-[#0B1E33]/60" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/packages"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-amber-200 backdrop-blur-md transition hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Tour Packages
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#EA580C] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              {pkg.category}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white">
              <Clock className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              {pkg.durationLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white">
              <MapPin className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              {pkg.destinations.join(" → ")}
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl font-serif text-3xl font-bold leading-tight sm:text-5xl">
            {pkg.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-200 sm:text-lg">
            {pkg.subtitle}
          </p>
        </div>
      </section>

      {/* Main Content + Sticky Form */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {/* Overview */}
            <div className="rounded-3xl border border-[#E5DFD3] bg-white p-6 shadow-xs sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-[#0B1E33]">
                Journey Overview
              </h2>
              <p className="mt-3 leading-relaxed text-[#475569]">{pkg.overview}</p>

              <h3 className="mt-6 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0D6E6E]">
                <Sparkles className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
                Trip Highlights
              </h3>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {pkg.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-[#0F172A]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0D6E6E]"
                      aria-hidden="true"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Day-Wise Itinerary */}
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#0B1E33]">
                Day-Wise Itinerary
              </h2>
              <div className="mt-5 space-y-4">
                {pkg.itinerary.map((day) => (
                  <div
                    key={day.day}
                    className="rounded-3xl border border-[#E5DFD3] bg-white p-6 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-[#0B1E33] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                        Day {day.day}
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-[#0B1E33]">
                        {day.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      {day.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3 border-t border-[#E5DFD3]/70 pt-3 text-xs text-[#0F172A]">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EFE6] px-3 py-1">
                        <BedDouble className="h-3.5 w-3.5 text-[#0D6E6E]" aria-hidden="true" />
                        {day.stay}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EFE6] px-3 py-1">
                        <Utensils className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                        {day.meals}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-3xl border border-[#0D6E6E]/25 bg-white p-6">
                <h2 className="font-serif text-xl font-semibold text-[#0D6E6E]">
                  What&apos;s Included
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#0F172A]">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0D6E6E]"
                        aria-hidden="true"
                      />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-[#E5DFD3] bg-[#F3EFE6] p-6">
                <h2 className="font-serif text-xl font-semibold text-[#0B1E33]">
                  Exclusions
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                  {pkg.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2">
                      <XCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]"
                        aria-hidden="true"
                      />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Package Photo Gallery */}
            <div>
              <h2 className="mb-4 font-serif text-2xl font-semibold text-[#0B1E33]">
                Scenic Highlights Gallery
              </h2>
              <GalleryLightbox
                items={galleryItems}
                columnsClass="grid-cols-1 sm:grid-cols-3"
              />
            </div>
          </div>

          {/* Sticky Booking Sidebar */}
          <div className="lg:col-span-4">
            <PackageEnquiryForm
              packageTitle={pkg.title}
              durationLabel={pkg.durationLabel}
              startingPrice={pkg.startingPrice}
            />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
