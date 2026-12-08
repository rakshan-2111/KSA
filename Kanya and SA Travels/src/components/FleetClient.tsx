"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  Briefcase,
  Calculator,
  Check,
  MessageCircle,
  Phone,
  Snowflake,
  Users,
} from "lucide-react";
import { FLEET_VEHICLES, POPULAR_ROUTES } from "@/data/vehicles";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site-config";
import { PageTransition } from "./PageTransition";

export function FleetClient() {
  const [selectedVehicleId, setSelectedVehicleId] = useState(FLEET_VEHICLES[1].id);
  const [tripMode, setTripMode] = useState<"outstation" | "local">("outstation");
  const [routeId, setRouteId] = useState(POPULAR_ROUTES[1].id);
  const [customKm, setCustomKm] = useState(250);
  const [days, setDays] = useState(2);

  const selectedVehicle =
    FLEET_VEHICLES.find((v) => v.id === selectedVehicleId) || FLEET_VEHICLES[0];

  const handleRouteSelect = (nextId: string) => {
    setRouteId(nextId);
    if (nextId !== "custom") {
      const found = POPULAR_ROUTES.find((r) => r.id === nextId);
      if (found) {
        setCustomKm(found.roundTripKm);
        setDays(found.suggestedDays);
      }
    }
  };

  const estimate = useMemo(() => {
    if (tripMode === "local") {
      return {
        billableKm: 80,
        kmFare: selectedVehicle.localPackage8Hr,
        driverBattaTotal: 0,
        total: selectedVehicle.localPackage8Hr,
        note: "Includes 8 Hours / 80 Km Kanyakumari local sightseeing & fuel.",
      };
    }

    const minKm = days * selectedVehicle.perDayMinKm;
    const billableKm = Math.max(customKm, minKm);
    const kmFare = billableKm * selectedVehicle.perKmRate;
    const driverBattaTotal = days * selectedVehicle.driverBatta;
    return {
      billableKm,
      kmFare,
      driverBattaTotal,
      total: kmFare + driverBattaTotal,
      note: `Calculated on ${billableKm} km (min ${selectedVehicle.perDayMinKm} km/day × ${days} day${days > 1 ? "s" : ""}). Tolls & state permits actuals.`,
    };
  }, [tripMode, selectedVehicle, customKm, days]);

  const estimateWhatsappMessage =
    tripMode === "local"
      ? `Namaskaram! Fare Estimator Enquiry:\n• Mode: Kanyakumari 8Hr/80Km Local Cab\n• Vehicle: ${selectedVehicle.name} (${selectedVehicle.models})\n• Estimated Fare: ₹${estimate.total.toLocaleString("en-IN")}\nPlease confirm availability.`
      : `Namaskaram! Outstation Taxi Fare Estimator Enquiry:\n• Vehicle: ${selectedVehicle.name} (${selectedVehicle.models})\n• Route: ${routeId === "custom" ? "Custom Distance" : POPULAR_ROUTES.find((r) => r.id === routeId)?.label}\n• Trip Duration: ${days} day(s) / ~${customKm} km\n• Estimated Total (Cab + Driver Bata): ₹${estimate.total.toLocaleString("en-IN")}\nPlease share final all-inclusive quote.`;

  return (
    <PageTransition>
      {/* Header */}
      <section className="bg-gradient-to-br from-[#0B1E33] via-[#103854] to-[#0D6E6E] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
            Airport Transfers • Local Sightseeing • Outstation &amp; Group Coaches
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">
            AC Taxi Fleet &amp; Fare Estimator
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            From couples needing a Trivandrum Airport Sedan to 25-member pilgrimage groups booking a luxury coach — inspect transparent rates and calculate your fare instantly.
          </p>
        </div>
      </section>

      {/* Interactive Fare Estimator */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#E5DFD3] bg-white shadow-xl">
          <div className="border-b border-[#E5DFD3] bg-[#F3EFE6] px-6 py-5 sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EA580C] text-white shadow">
                  <Calculator className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#0B1E33]">
                    Instant Taxi Fare Estimator
                  </h2>
                  <p className="text-xs text-[#475569]">
                    Select your vehicle &amp; route for an instant transparent breakup
                  </p>
                </div>
              </div>

              <div className="inline-flex rounded-full border border-[#E5DFD3] bg-white p-1">
                <button
                  type="button"
                  onClick={() => setTripMode("outstation")}
                  aria-pressed={tripMode === "outstation"}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    tripMode === "outstation"
                      ? "bg-[#0B1E33] text-white"
                      : "text-[#475569] hover:text-[#0B1E33]"
                  }`}
                >
                  Outstation / Multi-Day
                </button>
                <button
                  type="button"
                  onClick={() => setTripMode("local")}
                  aria-pressed={tripMode === "local"}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    tripMode === "local"
                      ? "bg-[#0B1E33] text-white"
                      : "text-[#475569] hover:text-[#0B1E33]"
                  }`}
                >
                  8Hr / 80Km Local
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
            {/* Estimator Controls */}
            <div className="space-y-5 lg:col-span-7">
              <div>
                <label
                  htmlFor="est-vehicle"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0D6E6E]"
                >
                  1. Choose Vehicle
                </label>
                <select
                  id="est-vehicle"
                  value={selectedVehicleId}
                  onChange={(e) => setSelectedVehicleId(e.target.value)}
                  className="h-12 w-full rounded-xl border border-[#E5DFD3] bg-[#FBF9F5] px-4 text-sm font-medium text-[#0B1E33]"
                >
                  {FLEET_VEHICLES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} ({v.models}) — ₹{v.perKmRate}/km | {v.capacity}
                    </option>
                  ))}
                </select>
              </div>

              {tripMode === "outstation" ? (
                <>
                  <div>
                    <label
                      htmlFor="est-route"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0D6E6E]"
                    >
                      2. Select Route Preset or Custom
                    </label>
                    <select
                      id="est-route"
                      value={routeId}
                      onChange={(e) => handleRouteSelect(e.target.value)}
                      className="h-12 w-full rounded-xl border border-[#E5DFD3] bg-[#FBF9F5] px-4 text-sm font-medium text-[#0B1E33]"
                    >
                      {POPULAR_ROUTES.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.label} (~{r.roundTripKm} km, {r.suggestedDays}d)
                        </option>
                      ))}
                      <option value="custom">Custom Round-Trip Distance</option>
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="est-km"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#475569]"
                      >
                        Approx. Round-Trip Distance (km)
                      </label>
                      <input
                        id="est-km"
                        type="number"
                        min={50}
                        max={4000}
                        value={customKm}
                        onChange={(e) => {
                          setRouteId("custom");
                          setCustomKm(Math.max(50, Number(e.target.value) || 0));
                        }}
                        className="h-12 w-full rounded-xl border border-[#E5DFD3] bg-[#FBF9F5] px-4 text-sm font-semibold text-[#0B1E33]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="est-days"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#475569]"
                      >
                        Number of Days
                      </label>
                      <input
                        id="est-days"
                        type="number"
                        min={1}
                        max={20}
                        value={days}
                        onChange={(e) => {
                          setRouteId("custom");
                          setDays(Math.max(1, Number(e.target.value) || 1));
                        }}
                        className="h-12 w-full rounded-xl border border-[#E5DFD3] bg-[#FBF9F5] px-4 text-sm font-semibold text-[#0B1E33]"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div className="rounded-2xl border border-[#0D6E6E]/20 bg-[#0D6E6E]/5 p-4 text-sm text-[#0F172A]">
                  <p className="font-semibold text-[#0D6E6E]">
                    8 Hours / 80 Km Local Sightseeing Package
                  </p>
                  <p className="mt-1 text-xs text-[#475569]">
                    Ideal for Kanyakumari Sunrise Point, Vivekananda Rock ferry jetty drops, Bhagavathy Amman Temple, Gandhi Mandapam, and Sunset Point.
                  </p>
                </div>
              )}
            </div>

            {/* Estimator Output Card */}
            <div className="flex flex-col justify-between rounded-3xl bg-[#0B1E33] p-6 text-white lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
                  Estimated Fare Summary
                </p>
                <p className="mt-1 font-serif text-xl font-semibold">
                  {selectedVehicle.name}
                </p>

                <dl className="mt-5 space-y-2.5 border-y border-white/15 py-4 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-slate-300">
                      {tripMode === "local"
                        ? "8Hr / 80Km Base Package"
                        : `Distance Charge (${estimate.billableKm} km × ₹${selectedVehicle.perKmRate})`}
                    </dt>
                    <dd className="font-semibold">
                      ₹{estimate.kmFare.toLocaleString("en-IN")}
                    </dd>
                  </div>
                  {tripMode === "outstation" ? (
                    <div className="flex justify-between">
                      <dt className="text-slate-300">
                        Driver Allowance ({days} × ₹{selectedVehicle.driverBatta})
                      </dt>
                      <dd className="font-semibold">
                        ₹{estimate.driverBattaTotal.toLocaleString("en-IN")}
                      </dd>
                    </div>
                  ) : null}
                </dl>

                <div className="mt-4 flex items-baseline justify-between">
                  <span className="text-sm text-slate-300">Estimated Total</span>
                  <span className="font-serif text-3xl font-bold text-amber-300">
                    ₹{estimate.total.toLocaleString("en-IN")}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {estimate.note}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(estimateWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#D97706] px-4 py-3 text-sm font-semibold text-white shadow transition hover:brightness-105"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Lock Quote on WhatsApp
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Fleet Cards */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <h2 className="font-serif text-3xl font-semibold text-[#0B1E33]">
          Complete Vehicle Lineup
        </h2>
        <p className="mt-2 text-sm text-[#475569] sm:text-base">
          All vehicles include commercial tourist permits, clean interiors, and experienced bilingual drivers.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FLEET_VEHICLES.map((vehicle) => (
            <article
              key={vehicle.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#E5DFD3] bg-white shadow-sm transition hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] bg-[#F3EFE6]">
                <Image
                  src={vehicle.image}
                  alt={vehicle.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#0B1E33]/85 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  {vehicle.category}
                </span>
                {vehicle.ac ? (
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-[#0D6E6E]">
                    <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
                    AC
                  </span>
                ) : null}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-2xl font-semibold text-[#0B1E33]">
                  {vehicle.name}
                </h3>
                <p className="text-sm font-medium text-[#0D6E6E]">{vehicle.models}</p>
                <p className="mt-2 text-xs text-[#475569]">{vehicle.idealFor}</p>

                <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-2xl bg-[#FBF9F5] p-3 text-xs text-[#0F172A]">
                  <div className="flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
                    <span>{vehicle.capacity}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-[#0D6E6E]" aria-hidden="true" />
                    <span>{vehicle.luggage}</span>
                  </div>
                </div>

                <ul className="mt-4 space-y-1.5 text-xs text-[#0F172A]">
                  {vehicle.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-[#0D6E6E]" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto border-t border-[#E5DFD3] pt-4">
                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="rounded-xl bg-[#F3EFE6] p-2.5">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
                        Outstation Rate
                      </span>
                      <span className="font-serif text-lg font-bold text-[#0B1E33]">
                        ₹{vehicle.perKmRate}/km
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#F3EFE6] p-2.5">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
                        8Hr / 80Km Local
                      </span>
                      <span className="font-serif text-lg font-bold text-[#EA580C]">
                        ₹{vehicle.localPackage8Hr.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <a
                    href={buildWhatsAppUrl(
                      `Hello! I want to book the ${vehicle.name} (${vehicle.models}) for my trip.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#D97706] text-sm font-semibold text-white shadow transition hover:brightness-105"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Book {vehicle.category} on WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
