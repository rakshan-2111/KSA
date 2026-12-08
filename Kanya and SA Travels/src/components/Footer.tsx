"use client";

import React from "react";
import Link from "next/link";
import {
  Clock,
  Compass,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site-config";
import { TOUR_PACKAGES } from "@/data/packages";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0B1E33] pb-24 text-slate-200 md:pb-0">
      {/* Subtle sunrise gradient top line */}
      <div className="h-1 w-full bg-gradient-to-r from-[#0D6E6E] via-[#F59E0B] to-[#EA580C]" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#EA580C] via-[#F59E0B] to-[#0D6E6E] text-white shadow-md">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <span className="block font-serif text-xl font-bold text-white">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-300">
                  Cape Comorin • Tamil Nadu
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              {t.footer.tagline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-amber-200">
              <ShieldCheck className="h-4 w-4 text-amber-400" aria-hidden="true" />
              TN Tourism Registered • 4.9★ Rated
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-serif text-lg font-semibold text-white">
              {t.footer.quickLinks}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/packages" className="transition hover:text-amber-300">
                  {t.nav.packages}
                </Link>
              </li>
              <li>
                <Link href="/vehicles" className="transition hover:text-amber-300">
                  {t.nav.vehicles}
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="transition hover:text-amber-300">
                  {t.nav.destinations}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="transition hover:text-amber-300">
                  {t.nav.gallery}
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-amber-300">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-amber-300">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tours */}
          <div>
            <h2 className="font-serif text-lg font-semibold text-white">
              {t.footer.popularPackages}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {TOUR_PACKAGES.slice(0, 5).map((pkg) => (
                <li key={pkg.slug}>
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="transition hover:text-amber-300"
                  >
                    {pkg.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Desk */}
          <div>
            <h2 className="font-serif text-lg font-semibold text-white">
              {t.footer.contactInfo}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>{SITE_CONFIG.address.full}</span>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center gap-2.5 transition hover:text-amber-300"
                >
                  <Phone className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2.5 transition hover:text-amber-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>
                  {SITE_CONFIG.workingHours.office}
                  <br />
                  <span className="text-xs text-teal-300">
                    {SITE_CONFIG.workingHours.support}
                  </span>
                </span>
              </li>
            </ul>
            <a
              href={buildWhatsAppUrl(
                "Hello Kanya and SA Travels! I would like to enquire about a Kanyakumari tour / taxi booking."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#14919B] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0D6E6E]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp 24/7
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. {t.footer.rights}
          </p>
          <p>
            Kanyakumari Local Sightseeing • Tamil Nadu & Kerala Tour Packages • Outstation Taxi & Tempo Traveller
          </p>
        </div>
      </div>
    </footer>
  );
}
