"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  Flame,
  Globe,
  Menu,
  Phone,
  Sparkles,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { useLanguage } from "./LanguageProvider";
import { TripPlannerModal } from "./TripPlannerModal";

export function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showOffer, setShowOffer] = useState(true);
  const [plannerOpen, setPlannerOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/packages", label: t.nav.packages },
    { href: "/vehicles", label: t.nav.vehicles },
    { href: "/destinations", label: t.nav.destinations },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  // Over the full-bleed hero at top of Home page, use translucent dark glass; on scroll or inner pages, crisp ivory glass
  const overHero = isHome && !scrolled;

  return (
    <>
      <a
        href="#main-content"
        className="skip-link visually-hidden fixed left-3 top-3 z-[100] rounded-lg bg-[#EA580C] px-4 py-2 text-sm font-semibold text-white shadow-lg"
      >
        Skip to main content
      </a>

      {/* Seasonal Offer Top Banner */}
      {showOffer ? (
        <div className="relative z-50 bg-gradient-to-r from-[#0B1E33] via-[#0D6E6E] to-[#0B1E33] px-4 py-2 text-center text-xs text-white sm:text-sm">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 pr-8">
            <span className="hidden items-center gap-1 rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-300 sm:inline-flex">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {SITE_CONFIG.seasonalOffer.code}
            </span>
            <p className="truncate font-medium">
              {lang === "en" ? SITE_CONFIG.seasonalOffer.en : SITE_CONFIG.seasonalOffer.ta}
            </p>
            <Link
              href="/packages"
              className="hidden shrink-0 font-semibold text-amber-300 underline decoration-amber-300/60 underline-offset-4 hover:text-amber-200 md:inline"
            >
              {t.common.bookNow}
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setShowOffer(false)}
            aria-label="Dismiss seasonal offer banner"
            className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-white/75 transition hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          overHero
            ? "border-b border-white/15 bg-[#0B1E33]/55 text-white backdrop-blur-md"
            : "border-b border-[#E5DFD3]/90 bg-[#FBF9F5]/88 text-[#0B1E33] shadow-sm backdrop-blur-lg"
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 rounded-xl py-1 focus-visible:outline-offset-4"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#EA580C] via-[#F59E0B] to-[#0D6E6E] text-white shadow-md transition-transform duration-300 group-hover:scale-105">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <span
                className={`block font-serif text-lg font-bold tracking-tight sm:text-xl ${
                  overHero ? "text-white" : "text-[#0B1E33]"
                }`}
              >
                {SITE_CONFIG.brandName}
              </span>
              <span
                className={`block text-[10px] font-semibold uppercase tracking-[0.2em] ${
                  overHero ? "text-amber-300" : "text-[#0D6E6E]"
                }`}
              >
                Kanyakumari • Est. 2012
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? overHero
                        ? "bg-white/20 text-amber-300"
                        : "bg-[#0D6E6E]/12 font-semibold text-[#0D6E6E]"
                      : overHero
                        ? "text-white/90 hover:bg-white/10 hover:text-white"
                        : "text-[#0F172A]/80 hover:bg-[#F3EFE6] hover:text-[#0B1E33]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Bilingual Toggle */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label={`Switch language to ${lang === "en" ? "Tamil" : "English"}`}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                overHero
                  ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                  : "border-[#E5DFD3] bg-white text-[#0B1E33] hover:bg-[#F3EFE6]"
              }`}
            >
              <Globe className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
              <span>{lang === "en" ? "தமிழ்" : "ENG"}</span>
            </button>

            <a
              href={SITE_CONFIG.phoneHref}
              className={`hidden items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition xl:inline-flex ${
                overHero
                  ? "text-amber-300 hover:bg-white/10"
                  : "text-[#0D6E6E] hover:bg-[#0D6E6E]/10"
              }`}
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => setPlannerOpen(true)}
              className="hidden rounded-full bg-gradient-to-r from-[#EA580C] to-[#D97706] px-4 py-2 text-sm font-semibold text-white shadow-md shadow-[#EA580C]/25 transition hover:brightness-105 sm:inline-flex"
            >
              {t.nav.bookNow}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`flex h-10 w-10 items-center justify-center rounded-xl border lg:hidden ${
                overHero
                  ? "border-white/25 bg-white/10 text-white"
                  : "border-[#E5DFD3] bg-white text-[#0B1E33]"
              }`}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Floating Trending Trips Ribbon (Sub-header bar on desktop) */}
        <div
          className={`hidden border-t transition-colors md:block ${
            overHero
              ? "border-white/10 bg-[#0B1E33]/40 text-slate-200"
              : "border-[#E5DFD3]/70 bg-[#F3EFE6]/75 text-[#475569]"
          }`}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EA580C] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                <Flame className="h-3 w-3" aria-hidden="true" />
                {t.hero.trendingLabel}
              </span>
              <Link
                href="/packages/triveni-pilgrimage-rameswaram-madurai"
                className="font-medium underline-offset-4 hover:underline"
              >
                {t.hero.trendingTrip}
              </Link>
            </div>
            <div className="flex items-center gap-4 text-[11px] font-medium">
              <Link href="/packages/kanyakumari-sunrise-heritage-day-tour" className="hover:underline">
                1-Day Kanyakumari Tour ₹2,499
              </Link>
              <span aria-hidden="true" className="opacity-40">•</span>
              <Link href="/vehicles" className="hover:underline">
                Fare Estimator & AC Fleet
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen ? (
          <nav
            aria-label="Mobile"
            className="border-t border-[#E5DFD3] bg-[#FBF9F5] px-4 pb-6 pt-3 text-[#0B1E33] shadow-xl lg:hidden"
          >
            <ul className="space-y-1">
              {navLinks.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block rounded-xl px-4 py-3 text-base font-medium ${
                        active
                          ? "bg-[#0D6E6E]/12 font-semibold text-[#0D6E6E]"
                          : "text-[#0F172A] hover:bg-[#F3EFE6]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#E5DFD3] pt-4">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#0B1E33]/20 bg-white px-3 py-2.5 text-sm font-semibold text-[#0B1E33]"
              >
                <Phone className="h-4 w-4 text-[#0D6E6E]" aria-hidden="true" />
                {t.nav.callUs}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setPlannerOpen(true);
                }}
                className="rounded-xl bg-gradient-to-r from-[#EA580C] to-[#D97706] px-3 py-2.5 text-sm font-semibold text-white"
              >
                {t.nav.bookNow}
              </button>
            </div>
          </nav>
        ) : null}
      </header>

      <TripPlannerModal open={plannerOpen} onClose={() => setPlannerOpen(false)} />
    </>
  );
}
