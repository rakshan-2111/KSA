"use client";

import React, { useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site-config";
import { FLEET_VEHICLES } from "@/data/vehicles";

export function PackageEnquiryForm({
  packageTitle,
  durationLabel,
  startingPrice,
}: {
  packageTitle: string;
  durationLabel: string;
  startingPrice: number;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("4 Guests");
  const [vehicle, setVehicle] = useState(FLEET_VEHICLES[1].name);
  const [pickup, setPickup] = useState("Kanyakumari");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `Namaskaram ${SITE_CONFIG.brandName}! I would like to book / customise:`,
      `• Package: ${packageTitle} (${durationLabel})`,
      `• Starting Price Seen: ₹${startingPrice.toLocaleString("en-IN")}`,
      `• Name: ${name || "Guest"}`,
      `• Phone: ${phone}`,
      `• Travel Date: ${date || "Flexible"}`,
      `• Travellers: ${guests}`,
      `• Pickup City: ${pickup}`,
      `• Preferred Vehicle: ${vehicle}`,
    ].join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <aside className="rounded-3xl border border-[#E5DFD3] bg-white p-6 shadow-lg lg:sticky lg:top-28">
      <div className="border-b border-[#E5DFD3] pb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-[#0D6E6E]">
          Starting from
        </span>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-serif text-3xl font-bold text-[#0B1E33]">
            ₹{startingPrice.toLocaleString("en-IN")}
          </span>
          <span className="text-xs text-[#475569]">per person</span>
        </div>
        <p className="mt-1 text-xs text-[#475569]">
          {durationLabel} • 100% Customisable Private Tour
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
        <div>
          <label
            htmlFor="pkg-name"
            className="mb-1 block text-xs font-semibold text-[#0B1E33]"
          >
            Full Name
          </label>
          <input
            id="pkg-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="h-10 w-full rounded-xl border border-[#E5DFD3] bg-[#FBF9F5] px-3 text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="pkg-phone"
            className="mb-1 block text-xs font-semibold text-[#0B1E33]"
          >
            WhatsApp / Phone Number
          </label>
          <input
            id="pkg-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="h-10 w-full rounded-xl border border-[#E5DFD3] bg-[#FBF9F5] px-3 text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="pkg-date"
              className="mb-1 block text-xs font-semibold text-[#0B1E33]"
            >
              Travel Date
            </label>
            <input
              id="pkg-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-10 w-full rounded-xl border border-[#E5DFD3] bg-[#FBF9F5] px-2.5 text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="pkg-guests"
              className="mb-1 block text-xs font-semibold text-[#0B1E33]"
            >
              Travellers
            </label>
            <select
              id="pkg-guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="h-10 w-full rounded-xl border border-[#E5DFD3] bg-[#FBF9F5] px-2.5 text-sm"
            >
              <option>2 Guests</option>
              <option>4 Guests</option>
              <option>6 Guests</option>
              <option>8–14 Guests</option>
              <option>15+ Group</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="pkg-pickup"
              className="mb-1 block text-xs font-semibold text-[#0B1E33]"
            >
              Pickup City
            </label>
            <select
              id="pkg-pickup"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className="h-10 w-full rounded-xl border border-[#E5DFD3] bg-[#FBF9F5] px-2.5 text-sm"
            >
              <option>Kanyakumari</option>
              <option>Nagercoil Jn</option>
              <option>Trivandrum</option>
              <option>Madurai</option>
              <option>Tuticorin</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="pkg-vehicle"
              className="mb-1 block text-xs font-semibold text-[#0B1E33]"
            >
              Vehicle
            </label>
            <select
              id="pkg-vehicle"
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              className="h-10 w-full rounded-xl border border-[#E5DFD3] bg-[#FBF9F5] px-2.5 text-sm"
            >
              {FLEET_VEHICLES.map((v) => (
                <option key={v.id} value={v.name}>
                  {v.category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#D97706] px-4 text-sm font-semibold text-white shadow-lg shadow-[#EA580C]/25 transition hover:brightness-105"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Enquire &amp; Book on WhatsApp
        </button>

        <a
          href={SITE_CONFIG.phoneHref}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#0B1E33]/20 bg-[#FBF9F5] text-sm font-semibold text-[#0B1E33] transition hover:bg-[#F3EFE6]"
        >
          <Phone className="h-4 w-4 text-[#0D6E6E]" aria-hidden="true" />
          Call {SITE_CONFIG.phoneDisplay}
        </a>
      </form>
    </aside>
  );
}
