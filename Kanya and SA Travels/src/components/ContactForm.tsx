"use client";

import React, { useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site-config";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Tour Package Enquiry");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = [
      `Namaskaram ${SITE_CONFIG.brandName}! New Website Contact Message:`,
      `• Name: ${name}`,
      `• Phone: ${phone}`,
      email ? `• Email: ${email}` : "",
      `• Service: ${service}`,
      `• Message: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(formatted), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#E5DFD3] bg-white p-6 shadow-lg sm:p-8"
    >
      <h2 className="font-serif text-2xl font-semibold text-[#0B1E33]">
        Send an Enquiry to Our Kanyakumari Desk
      </h2>
      <p className="mt-1 text-sm text-[#475569]">
        Submitting opens WhatsApp with your details pre-filled for an immediate human response.
      </p>

      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1E33]"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Meenakshi Sundaram"
              className="h-11 w-full rounded-xl border border-[#E5DFD3] bg-[#FBF9F5] px-3.5 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1E33]"
            >
              Phone / WhatsApp
            </label>
            <input
              id="contact-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="h-11 w-full rounded-xl border border-[#E5DFD3] bg-[#FBF9F5] px-3.5 text-sm"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1E33]"
            >
              Email (Optional)
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-11 w-full rounded-xl border border-[#E5DFD3] bg-[#FBF9F5] px-3.5 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="contact-service"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1E33]"
            >
              Service Needed
            </label>
            <select
              id="contact-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#E5DFD3] bg-[#FBF9F5] px-3.5 text-sm"
            >
              <option>Tour Package Enquiry</option>
              <option>Kanyakumari Local Sightseeing Cab</option>
              <option>Trivandrum / Madurai Airport Transfer</option>
              <option>Tempo Traveller / Mini Bus Rental</option>
              <option>Custom Honeymoon / Family Itinerary</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1E33]"
          >
            Trip Dates &amp; Requirements
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your arrival dates, number of travellers, and preferred destinations..."
            className="w-full rounded-xl border border-[#E5DFD3] bg-[#FBF9F5] p-3.5 text-sm"
          />
        </div>

        <button
          type="submit"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#D97706] px-6 text-sm font-semibold text-white shadow-lg shadow-[#EA580C]/25 transition hover:brightness-105"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Send via WhatsApp
        </button>

        {sent ? (
          <p
            role="status"
            className="flex items-center gap-2 rounded-xl bg-[#0D6E6E]/10 px-4 py-3 text-xs font-medium text-[#0D6E6E]"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            WhatsApp window opened with your pre-filled enquiry! If it was blocked by a pop-up blocker, please call {SITE_CONFIG.phoneDisplay}.
          </p>
        ) : null}
      </div>
    </form>
  );
}
