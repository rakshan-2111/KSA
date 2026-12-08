"use client";

import React, { useEffect, useRef, useState } from "react";
import { Calendar, MapPin, MessageCircle, Phone, Users, X } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site-config";
import { TOUR_PACKAGES } from "@/data/packages";
import { FLEET_VEHICLES } from "@/data/vehicles";

interface TripPlannerModalProps {
  open: boolean;
  onClose: () => void;
  defaultDestination?: string;
}

/**
 * Accessible Trip Planner overlay using the native <dialog> element.
 */
export function TripPlannerModal({
  open,
  onClose,
  defaultDestination = "",
}: TripPlannerModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState(
    defaultDestination || TOUR_PACKAGES[0].title
  );
  const [date, setDate] = useState("");
  const [travellers, setTravellers] = useState("4 Guests");
  const [vehicle, setVehicle] = useState(FLEET_VEHICLES[1].name);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (defaultDestination) {
      setDestination(defaultDestination);
    }
  }, [defaultDestination]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Safari fallback for light-dismiss (closedby="any")
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };
    const onCloseEvent = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    dialog.addEventListener("close", onCloseEvent);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
      dialog.removeEventListener("close", onCloseEvent);
    };
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Namaskaram ${SITE_CONFIG.brandName}! I would like to plan a trip:`,
      `• Name: ${name || "Guest"}`,
      `• Phone: ${phone || "Not shared"}`,
      `• Destination / Package: ${destination}`,
      `• Travel Date: ${date || "Flexible"}`,
      `• Travellers: ${travellers}`,
      `• Preferred Vehicle: ${vehicle}`,
      notes ? `• Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(lines), "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="planner-dialog-title"
      className="m-auto w-[calc(100%-1.5rem)] max-w-xl rounded-3xl border border-[#E5DFD3] bg-[#FBF9F5] p-0 text-[#0F172A] shadow-2xl"
    >
      <div className="relative overflow-hidden rounded-t-3xl bg-gradient-to-r from-[#0B1E33] via-[#103854] to-[#0D6E6E] px-6 py-5 text-white">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close trip planner"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
          Instant WhatsApp Desk
        </p>
        <h1
          id="planner-dialog-title"
          className="mt-1 font-serif text-2xl font-semibold sm:text-3xl"
        >
          Plan Your Kanyakumari Journey
        </h1>
        <p className="mt-1 text-sm text-slate-200">
          Share your preferences and receive a custom itinerary & fare within 10 minutes.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="planner-name"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
            >
              Your Name
            </label>
            <input
              id="planner-name"
              type="text"
              required
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Karthik Subramanian"
              className="w-full rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D6E6E]"
            />
          </div>
          <div>
            <label
              htmlFor="planner-phone"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
            >
              Phone / WhatsApp
            </label>
            <input
              id="planner-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D6E6E]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="planner-destination"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#475569]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
            Destination or Tour Package
          </label>
          <select
            id="planner-destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2.5 text-sm text-[#0F172A]"
          >
            {TOUR_PACKAGES.map((p) => (
              <option key={p.slug} value={p.title}>
                {p.title} ({p.durationLabel})
              </option>
            ))}
            <option value="Kanyakumari Local Sightseeing Taxi">
              Kanyakumari Local Sightseeing Taxi
            </option>
            <option value="Trivandrum / Madurai Airport Transfer">
              Trivandrum / Madurai Airport Transfer
            </option>
            <option value="Custom Multi-City South India Tour">
              Custom Multi-City South India Tour
            </option>
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="planner-date"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#475569]"
            >
              <Calendar className="h-3.5 w-3.5 text-[#0D6E6E]" aria-hidden="true" />
              Start Date
            </label>
            <input
              id="planner-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-[#E5DFD3] bg-white px-3 py-2.5 text-sm text-[#0F172A]"
            />
          </div>

          <div>
            <label
              htmlFor="planner-travellers"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#475569]"
            >
              <Users className="h-3.5 w-3.5 text-[#0D6E6E]" aria-hidden="true" />
              Travellers
            </label>
            <select
              id="planner-travellers"
              value={travellers}
              onChange={(e) => setTravellers(e.target.value)}
              className="w-full rounded-xl border border-[#E5DFD3] bg-white px-3 py-2.5 text-sm text-[#0F172A]"
            >
              <option>2 Guests (Couple)</option>
              <option>4 Guests</option>
              <option>6 Guests (Family)</option>
              <option>8–14 Guests (Tempo)</option>
              <option>15–30 Guests (Mini Bus)</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="planner-vehicle"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
            >
              Vehicle
            </label>
            <select
              id="planner-vehicle"
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              className="w-full rounded-xl border border-[#E5DFD3] bg-white px-3 py-2.5 text-sm text-[#0F172A]"
            >
              {FLEET_VEHICLES.map((v) => (
                <option key={v.id} value={v.name}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="planner-notes"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
          >
            Pickup Point / Special Requests (Optional)
          </label>
          <textarea
            id="planner-notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Pickup from Kanyakumari Railway Station at 6 AM, senior citizen friendly hotel..."
            className="w-full rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2 text-sm text-[#0F172A]"
          />
        </div>

        <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
          <button
            type="submit"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#D97706] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#EA580C]/25 transition hover:brightness-105"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send Enquiry via WhatsApp
          </button>
          <a
            href={SITE_CONFIG.phoneHref}
            className="flex items-center justify-center gap-2 rounded-xl border border-[#0B1E33]/20 bg-white px-4 py-3 text-sm font-semibold text-[#0B1E33] transition hover:bg-[#F3EFE6]"
          >
            <Phone className="h-4 w-4 text-[#0D6E6E]" aria-hidden="true" />
            Call Desk
          </a>
        </div>
      </form>
    </dialog>
  );
}
