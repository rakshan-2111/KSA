"use client";

import React, { useState } from "react";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site-config";
import { useLanguage } from "./LanguageProvider";
import { TripPlannerModal } from "./TripPlannerModal";

export function FloatingActions() {
  const { t } = useLanguage();
  const [plannerOpen, setPlannerOpen] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(
    "Hello Kanya and SA Travels! I am interested in planning a Kanyakumari / South India trip. Please share details."
  );

  return (
    <>
      {/* Floating WhatsApp Button (Desktop & Mobile above sticky bar) */}
      <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end gap-2.5 md:bottom-6 md:right-6">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Kanya and SA Travels on WhatsApp"
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-xl shadow-emerald-950/25 transition-transform duration-200 hover:scale-105 md:h-14 md:w-auto md:gap-2.5 md:px-5"
        >
          <span
            className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#16A34A]/35"
            aria-hidden="true"
          />
          <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span className="hidden text-sm font-semibold md:inline">
            {t.nav.whatsapp}
          </span>
        </a>
      </div>

      {/* Sticky Mobile Bottom CTA Bar (Call Now + Book Now) */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5DFD3] bg-[#FBF9F5]/95 px-3 py-2.5 shadow-[0_-8px_24px_rgba(11,30,51,0.1)] backdrop-blur-md md:hidden"
        role="region"
        aria-label="Quick mobile booking actions"
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={SITE_CONFIG.phoneHref}
            className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#0B1E33]/20 bg-white px-3 py-2 text-sm font-semibold text-[#0B1E33] active:scale-[0.99]"
          >
            <Phone className="h-4 w-4 text-[#0D6E6E]" aria-hidden="true" />
            <span>{t.nav.callUs}</span>
          </a>
          <button
            type="button"
            onClick={() => setPlannerOpen(true)}
            className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#D97706] px-3 py-2 text-sm font-semibold text-white shadow-md active:scale-[0.99]"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>{t.nav.bookNow}</span>
          </button>
        </div>
      </div>

      <TripPlannerModal open={plannerOpen} onClose={() => setPlannerOpen(false)} />
    </>
  );
}
