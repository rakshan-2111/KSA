"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BadgeIndianRupee,
  Car,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Flame,
  Headset,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Sunrise,
  Users,
} from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site-config";
import { TOUR_PACKAGES } from "@/data/packages";
import { FLEET_VEHICLES } from "@/data/vehicles";
import {
  KANYAKUMARI_ATTRACTIONS,
  MARQUEE_DESTINATIONS,
} from "@/data/destinations";
import {
  GALLERY_ITEMS,
  HOW_IT_WORKS,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from "@/data/site-content";
import { useLanguage } from "./LanguageProvider";
import { AnimatedCounter, FadeInUp, SectionHeading } from "./MotionPrimitives";
import { QuickEnquiryBar } from "./QuickEnquiryBar";
import { PackageCard } from "./PackageCard";
import { GalleryLightbox } from "./GalleryLightbox";
import { FaqAccordion } from "./FaqAccordion";
import { TripPlannerModal } from "./TripPlannerModal";

const HERO_SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1542523702-afedea3e2be1?auto=format&fit=crop&w=1800&q=85",
    alt: "Golden hour sunrise over crashing waves and coastal rocks at Kanyakumari",
    caption: "Triveni Sangam Sunrise • Kanyakumari",
  },
  {
    src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1800&q=85",
    alt: "Serene Kerala backwaters houseboat gliding along palm-fringed lagoons",
    caption: "Alleppey Backwaters • Kerala Tours",
  },
  {
    src: "https://images.unsplash.com/photo-1491497895121-1334fc14d8c9?auto=format&fit=crop&w=1800&q=85",
    alt: "Emerald rolling tea gardens in the misty hills of Munnar",
    caption: "Munnar Tea Valleys • Western Ghats",
  },
  {
    src: "https://images.unsplash.com/photo-1779641830090-366bd596276f?auto=format&fit=crop&w=1800&q=85",
    alt: "Ancient sculpted South Indian temple gopuram in Tamil Nadu",
    caption: "Madurai & Rameswaram • Temple Circuits",
  },
];

const ICON_MAP = {
  ShieldCheck,
  Sparkles,
  BadgeIndianRupee,
  Headset,
  Compass,
};

export function HomeClient() {
  const { lang, t } = useLanguage();
  const [slideIndex, setSlideIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [plannerOpen, setPlannerOpen] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const featuredPackages = TOUR_PACKAGES.filter((p) => p.featured);
  const activeTestimonial = TESTIMONIALS[testimonialIndex];

  return (
    <div>
      {/* 1. CINEMATIC PARALLAX HERO SLIDER */}
      <section
        ref={heroRef}
        aria-label="Hero showcase"
        className="relative flex min-h-[88svh] items-center overflow-hidden bg-[#0B1E33] pb-24 pt-16 text-white sm:min-h-[90svh] sm:pb-28"
      >
        {/* Parallax Image Layer */}
        <motion.div
          style={{ y: heroParallaxY }}
          className="absolute inset-0 -top-10 -bottom-10"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                idx === slideIndex ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                fetchPriority={idx === 0 ? "high" : "low"}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          ))}
          {/* Multi-layer Ocean Navy & Sunrise Vignette */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E33]/90 via-[#0B1E33]/65 to-[#0B1E33]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E33] via-transparent to-[#0B1E33]/40" />
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-amber-300 backdrop-blur-md">
                  <Sunrise className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                  <span>{t.hero.eyebrow}</span>
                </div>
                <Link
                  href="/packages/triveni-pilgrimage-rameswaram-madurai"
                  className="inline-flex items-center gap-2 rounded-full border border-[#EA580C]/50 bg-[#EA580C]/20 px-3.5 py-1.5 text-xs font-medium text-amber-100 backdrop-blur-md transition hover:bg-[#EA580C]/35"
                >
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EA580C] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    <Flame className="h-3 w-3" aria-hidden="true" />
                    {t.hero.trendingLabel}
                  </span>
                  <span className="truncate max-w-[260px] sm:max-w-none">{t.hero.trendingTrip}</span>
                </Link>
              </div>

              <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[4rem]">
                {t.hero.headline}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg lg:text-xl">
                {t.hero.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setPlannerOpen(true)}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#EA580C] to-[#D97706] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#EA580C]/35 transition hover:-translate-y-0.5 hover:brightness-105 sm:text-base"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={buildWhatsAppUrl(
                    "Namaskaram Kanya and SA Travels! I would like help planning a Kanyakumari & South India trip."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20 sm:text-base"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span>{t.hero.ctaSecondary}</span>
                </a>
              </div>

              {/* Trust Badges */}
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-200 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                  4.9/5 Guest Rating
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-teal-300" aria-hidden="true" />
                  Verified Local Drivers
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  5:30 AM Sunrise Pickups
                </span>
              </div>
            </div>

            {/* Right Floating Coastal Highlight Card (Desktop) */}
            <div className="hidden lg:col-span-4 lg:block">
              <div className="glass-dark rounded-3xl border border-white/15 p-5 text-white shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src="/images/thiruvalluvar-statue.jpg"
                    alt="Thiruvalluvar Statue standing off Kanyakumari shore"
                    fill
                    sizes="360px"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#EA580C] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    Cape Comorin
                  </span>
                </div>
                <p className="mt-4 font-serif text-lg font-semibold">
                  Triveni Sangam &amp; Glass Bridge Tour
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Private AC cab + sunrise view + ferry queue guidance + Padmanabhapuram Palace.
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <div>
                    <span className="text-[11px] text-slate-300">1-Day Private Cab</span>
                    <p className="font-serif text-xl font-bold text-amber-300">₹2,499</p>
                  </div>
                  <Link
                    href="/packages/kanyakumari-sunrise-heritage-day-tour"
                    className="rounded-xl bg-white/15 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/25"
                  >
                    View Tour →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Slide Dots + Active Location */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-medium tracking-wide text-amber-200/90">
              {HERO_SLIDES[slideIndex].caption}
            </p>
            <div className="flex items-center gap-2" role="group" aria-label="Hero slide controls">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.caption}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Show slide ${idx + 1}: ${s.caption}`}
                  aria-current={idx === slideIndex}
                  className={`h-2 rounded-full transition-all ${
                    idx === slideIndex ? "w-8 bg-[#F59E0B]" : "w-2 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. FLOATING QUICK-ENQUIRY BAR */}
      <QuickEnquiryBar />

      {/* 3. MARQUEE OF DESTINATIONS */}
      <div
        aria-label="Popular destinations covered"
        className="mt-10 overflow-hidden border-y border-[#E5DFD3] bg-[#0B1E33] py-3.5 text-white"
      >
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_DESTINATIONS, ...MARQUEE_DESTINATIONS].map((place, idx) => (
            <span
              key={`${place}-${idx}`}
              className="inline-flex items-center gap-3 text-sm font-medium tracking-wide text-slate-100"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
              <span>{place}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 4. FEATURED TOUR PACKAGES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow={t.sections.packagesEyebrow}
            title={t.sections.packagesTitle}
            subtitle={t.sections.packagesSubtitle}
          />
          <Link
            href="/packages"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#0B1E33]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1E33] transition hover:border-[#0D6E6E] hover:bg-[#0D6E6E] hover:text-white"
          >
            <span>{t.common.viewAllPackages}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
          {featuredPackages.map((pkg, idx) => (
            <FadeInUp key={pkg.slug} delay={idx * 0.06}>
              <PackageCard pkg={pkg} />
            </FadeInUp>
          ))}
        </div>
      </section>

      {/* 5. TOP ATTRACTIONS IN KANYAKUMARI */}
      <section className="bg-[#F3EFE6] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.sections.attractionsEyebrow}
            title={t.sections.attractionsTitle}
            subtitle={t.sections.attractionsSubtitle}
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {KANYAKUMARI_ATTRACTIONS.map((item, idx) => (
              <FadeInUp
                key={item.id}
                delay={idx * 0.05}
                className={idx === 0 ? "sm:col-span-2 lg:col-span-2" : ""}
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#E5DFD3] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div
                    className={`relative overflow-hidden bg-[#0B1E33] ${
                      idx === 0 ? "aspect-[16/9] lg:aspect-[21/10]" : "aspect-[16/10]"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes={
                        idx === 0
                          ? "(max-width: 1024px) 100vw, 66vw"
                          : "(max-width: 640px) 100vw, 33vw"
                      }
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E33]/80 via-[#0B1E33]/20 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B1E33]">
                      {item.category}
                    </span>
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-amber-200">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.distanceFromCenter}
                      </span>
                      <span className="hidden sm:inline">{item.bestTime}</span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-serif text-xl font-semibold text-[#0B1E33]">
                      {lang === "ta" ? item.tamilName : item.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">
                      {item.summary}
                    </p>
                  </div>
                </article>
              </FadeInUp>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 rounded-full bg-[#0B1E33] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0D6E6E]"
            >
              <span>Explore Tamil Nadu &amp; Kerala Destinations</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US (DEEP OCEAN NAVY BAND) */}
      <section className="relative overflow-hidden bg-[#0B1E33] py-16 text-white lg:py-22">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#0D6E6E]/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#EA580C]/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow={t.sections.whyEyebrow}
            title={t.sections.whyTitle}
            subtitle={t.sections.whySubtitle}
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = ICON_MAP[item.iconName];
              return (
                <FadeInUp key={item.id} delay={idx * 0.06}>
                  <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition hover:border-amber-300/40 hover:bg-white/10">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EA580C] to-[#F59E0B] text-white shadow-lg">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </FadeInUp>
              );
            })}
          </div>

          {/* 9. ANIMATED STATS COUNTERS */}
          <div className="mt-14 grid grid-cols-2 gap-4 rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-md sm:p-8 lg:grid-cols-4">
            {SITE_CONFIG.stats.map((stat) => (
              <div key={stat.labelEn} className="text-center">
                <p className="font-serif text-3xl font-bold text-amber-300 sm:text-4xl">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-300 sm:text-sm">
                  {lang === "ta" ? stat.labelTa : stat.labelEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FLEET PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow={t.sections.fleetEyebrow}
            title={t.sections.fleetTitle}
            subtitle={t.sections.fleetSubtitle}
          />
          <Link
            href="/vehicles"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#0B1E33]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1E33] transition hover:border-[#0D6E6E] hover:bg-[#0D6E6E] hover:text-white"
          >
            <Car className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
            <span>{t.common.viewAllFleet}</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {FLEET_VEHICLES.map((vehicle, idx) => (
            <FadeInUp key={vehicle.id} delay={idx * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E5DFD3] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F3EFE6]">
                  <Image
                    src={vehicle.image}
                    alt={vehicle.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0B1E33]/85 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    {vehicle.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-serif text-lg font-semibold text-[#0B1E33]">
                    {vehicle.name}
                  </h3>
                  <p className="text-xs text-[#475569]">{vehicle.models}</p>
                  <div className="mt-3 flex items-center gap-2 text-xs font-medium text-[#0D6E6E]">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{vehicle.capacity}</span>
                  </div>
                  <div className="mt-auto pt-4">
                    <div className="flex items-baseline justify-between border-t border-[#E5DFD3] pt-3">
                      <span className="text-xs text-[#475569]">Outstation</span>
                      <span className="font-serif text-lg font-bold text-[#EA580C]">
                        ₹{vehicle.perKmRate}/km
                      </span>
                    </div>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello! I would like to book the ${vehicle.name} (${vehicle.models}) at ₹${vehicle.perKmRate}/km.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 block w-full rounded-xl bg-[#0B1E33] py-2 text-center text-xs font-semibold text-white transition hover:bg-[#0D6E6E]"
                    >
                      Book Vehicle
                    </a>
                  </div>
                </div>
              </article>
            </FadeInUp>
          ))}
        </div>
      </section>

      {/* 8. HOW IT WORKS IN 3 STEPS */}
      <section className="bg-[#F3EFE6] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={t.sections.howEyebrow} title={t.sections.howTitle} />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map((item, idx) => (
              <FadeInUp key={item.step} delay={idx * 0.08}>
                <div className="relative flex h-full flex-col rounded-3xl border border-[#E5DFD3] bg-white p-7 shadow-sm">
                  <span className="font-serif text-4xl font-bold text-[#EA580C]/25">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#0B1E33]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* 10. TESTIMONIALS CAROUSEL */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <SectionHeading
          eyebrow={t.sections.testimonialsEyebrow}
          title={t.sections.testimonialsTitle}
        />

        <div className="mx-auto mt-10 max-w-4xl">
          <div className="relative overflow-hidden rounded-3xl border border-[#E5DFD3] bg-white p-6 shadow-lg sm:p-10">
            <Quote
              className="h-10 w-10 text-[#EA580C]/25"
              aria-hidden="true"
            />
            <div className="mt-3 flex items-center gap-1" aria-label={`${activeTestimonial.rating} out of 5 stars`}>
              {Array.from({ length: activeTestimonial.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-amber-400 text-amber-400"
                  aria-hidden="true"
                />
              ))}
            </div>
            <blockquote className="mt-4 font-serif text-xl leading-relaxed text-[#0B1E33] sm:text-2xl">
              &ldquo;{activeTestimonial.quote}&rdquo;
            </blockquote>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5DFD3] pt-5">
              <div>
                <p className="font-semibold text-[#0B1E33]">{activeTestimonial.name}</p>
                <p className="text-xs text-[#475569]">
                  {activeTestimonial.location} •{" "}
                  <span className="font-medium text-[#0D6E6E]">
                    {activeTestimonial.tripType}
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIndex(
                      (testimonialIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                    )
                  }
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DFD3] bg-[#FBF9F5] text-[#0B1E33] transition hover:bg-[#0B1E33] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIndex((testimonialIndex + 1) % TESTIMONIALS.length)
                  }
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DFD3] bg-[#FBF9F5] text-[#0B1E33] transition hover:bg-[#0B1E33] hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-5 flex justify-center gap-2">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTestimonialIndex(idx)}
                aria-label={`Read testimonial from ${item.name}`}
                aria-current={idx === testimonialIndex}
                className={`h-2 rounded-full transition-all ${
                  idx === testimonialIndex
                    ? "w-8 bg-[#0D6E6E]"
                    : "w-2 bg-[#E5DFD3] hover:bg-[#0D6E6E]/40"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 11. PHOTO GALLERY WITH LIGHTBOX */}
      <section className="bg-[#F3EFE6] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow={t.sections.galleryEyebrow}
              title={t.sections.galleryTitle}
            />
            <Link
              href="/gallery"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#0B1E33]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1E33] transition hover:bg-[#0B1E33] hover:text-white"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10">
            <GalleryLightbox items={GALLERY_ITEMS.slice(0, 8)} />
          </div>
        </div>
      </section>

      {/* 12. FAQ ACCORDION */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <SectionHeading eyebrow={t.sections.faqEyebrow} title={t.sections.faqTitle} />
        <div className="mt-10">
          <FaqAccordion />
        </div>
      </section>

      {/* 13. FINAL CTA BANNER */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1E33] via-[#0D6E6E] to-[#103854] px-6 py-14 text-center text-white shadow-2xl sm:px-12 lg:py-16">
          <div
            className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-[#EA580C]/30 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
              <Sunrise className="h-3.5 w-3.5" aria-hidden="true" />
              Kanyakumari Travel Desk
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
              {t.sections.ctaBannerTitle}
            </h2>
            <p className="mt-4 text-base text-slate-200 sm:text-lg">
              {t.sections.ctaBannerSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => setPlannerOpen(true)}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#EA580C] to-[#D97706] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-105 sm:text-base"
              >
                {t.hero.ctaPrimary}
              </button>
              <a
                href={buildWhatsAppUrl(
                  "Hello Kanya and SA Travels! Please help me plan my upcoming Kanyakumari & South India tour."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#16A34A] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-105 sm:text-base"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {t.hero.ctaSecondary}
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20 sm:text-base"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <TripPlannerModal open={plannerOpen} onClose={() => setPlannerOpen(false)} />
    </div>
  );
}
