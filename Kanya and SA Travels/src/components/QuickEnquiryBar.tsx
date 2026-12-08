"use client";

import React, { useState } from "react";
import { Calendar, MapPin, MessageCircle, Phone, Users } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site-config";
import { useLanguage } from "./LanguageProvider";

export function QuickEnquiryBar() {
  const { t } = useLanguage();
  const [destination, setDestination] = useState("Kanyakumari Local Sightseeing");
  const [date, setDate] = useState("");
  const [travellers, setTravellers] = useState("4 Travellers");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      "Hello Kanya and SA Travels! Quick Enquiry from Home Page:",
      `• Destination: ${destination}`,
      `• Travel Date: ${date || "Flexible"}`,
      `• Travellers: ${travellers}`,
      `• Contact Phone: ${phone || "Callback requested"}`,
    ].join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      aria-label="Quick trip enquiry"
      className="relative z-20 mx-auto -mt-12 max-w-6xl px-4 sm:-mt-16 sm:px-6 lg:px-8"
    >
      <form
        onSubmit={handleSubmit}
        className="glass-surface rounded-3xl border border-[#E5DFD3] p-4 shadow-2xl shadow-[#0B1E33]/12 sm:p-6"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D6E6E]">
            {t.quickEnquiry.title}
          </p>
          <span className="text-xs font-medium text-[#475569]">
            Average WhatsApp reply: &lt; 10 mins
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label
              htmlFor="quick-dest"
              className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#0B1E33]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
              {t.quickEnquiry.destination}
            </label>
            <select
              id="quick-dest"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#E5DFD3] bg-white px-3 text-sm text-[#0F172A]"
            >
              <option>Kanyakumari Local Sightseeing</option>
              <option>Kanyakumari • Rameswaram • Madurai</option>
              <option>Munnar • Thekkady • Alleppey</option>
              <option>Kovalam &amp; Trivandrum Transfer</option>
              <option>Kodaikanal &amp; Madurai</option>
              <option>Outstation Taxi / Tempo Traveller</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="quick-date"
              className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#0B1E33]"
            >
              <Calendar className="h-3.5 w-3.5 text-[#0D6E6E]" aria-hidden="true" />
              {t.quickEnquiry.date}
            </label>
            <input
              id="quick-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#E5DFD3] bg-white px-3 text-sm text-[#0F172A]"
            />
          </div>

          <div>
            <label
              htmlFor="quick-travellers"
              className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#0B1E33]"
            >
              <Users className="h-3.5 w-3.5 text-[#0D6E6E]" aria-hidden="true" />
              {t.quickEnquiry.travellers}
            </label>
            <select
              id="quick-travellers"
              value={travellers}
              onChange={(e) => setTravellers(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#E5DFD3] bg-white px-3 text-sm text-[#0F172A]"
            >
              <option>2 Travellers</option>
              <option>4 Travellers</option>
              <option>6 Travellers</option>
              <option>8–14 (Tempo Traveller)</option>
              <option>15+ (Mini Bus)</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="quick-phone"
              className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#0B1E33]"
            >
              <Phone className="h-3.5 w-3.5 text-[#0D6E6E]" aria-hidden="true" />
              {t.quickEnquiry.phone}
            </label>
            <input
              id="quick-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t.quickEnquiry.placeholderPhone}
              className="h-11 w-full rounded-xl border border-[#E5DFD3] bg-white px-3 text-sm text-[#0F172A]"
            />
          </div>

          <div className="flex items-end sm:col-span-2 lg:col-span-1">
            <button
              type="submit"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#D97706] px-4 text-sm font-semibold text-white shadow-lg shadow-[#EA580C]/25 transition hover:brightness-105"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.quickEnquiry.submit}</span>
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
