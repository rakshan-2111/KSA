import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Compass, HeartHandshake, MessageCircle, ShieldCheck } from "lucide-react";
import { ABOUT_TEAM, CERTIFICATIONS } from "@/data/site-content";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site-config";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "About Us — Our Story, Team & Certifications",
  description:
    "Founded in Kanyakumari in 2012, Kanya and SA Travels delivers verified chauffeur-driven tours across Tamil Nadu and Kerala with transparent pricing.",
};

export default function AboutPage() {
  return (
    <PageTransition>
      <section className="bg-gradient-to-br from-[#0B1E33] via-[#103854] to-[#0D6E6E] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
            Since 2012 • Kanyakumari, Tamil Nadu
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">
            Hospitality Born Where Three Oceans Meet
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            From a two-car family desk steps away from Triveni Sangam to a 45+ vehicle fleet serving pilgrims, families, honeymooners, and international guests across South India.
          </p>
        </div>
      </section>

      {/* Story & Mission */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#E5DFD3] shadow-xl lg:col-span-6">
            <Image
              src="/images/thiruvalluvar-statue.jpg"
              alt="Thiruvalluvar Statue off the coast of Kanyakumari"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-5 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#0D6E6E]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0D6E6E]">
              <Compass className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
              Our Story
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#0B1E33] sm:text-4xl">
              Local Knowledge. Honest Fares. Unhurried Memories.
            </h2>
            <p className="leading-relaxed text-[#475569]">
              When travellers arrive in Kanyakumari before dawn—whether off an overnight train from Chennai or an early flight into Trivandrum—the first thing they need is a dependable host. Founded by Sundaravel Murugan in 2012, {SITE_CONFIG.brandName} was created to eliminate taxi haggling and rushed sightseeing schedules.
            </p>
            <p className="leading-relaxed text-[#475569]">
              Every chauffeur on our roster is trained not only in defensive highway and Western Ghats driving, but in temple traditions, coastal heritage, and senior-citizen assistance.
            </p>

            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E5DFD3] bg-white p-4">
                <HeartHandshake className="h-6 w-6 text-[#EA580C]" aria-hidden="true" />
                <h3 className="mt-2 font-serif text-lg font-semibold text-[#0B1E33]">
                  Our Mission
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  To make Tamil Nadu &amp; Kerala travel transparent, safe, and warm for every family, pilgrim, and global explorer.
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5DFD3] bg-white p-4">
                <Award className="h-6 w-6 text-[#0D6E6E]" aria-hidden="true" />
                <h3 className="mt-2 font-serif text-lg font-semibold text-[#0B1E33]">
                  Our Promise
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  Clean late-model vehicles, fixed written quotes over WhatsApp, and 24/7 direct access to our Kanyakumari desk.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-[#F3EFE6] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#EA580C]">
              Leadership &amp; Operations
            </span>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#0B1E33]">
              Meet the People Behind Your Journey
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ABOUT_TEAM.map((member) => (
              <article
                key={member.name}
                className="rounded-3xl border border-[#E5DFD3] bg-white p-6 shadow-xs"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B1E33] font-serif text-lg font-bold text-amber-300">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-[#0B1E33]">
                  {member.name}
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0D6E6E]">
                  {member.role}
                </p>
                <p className="mt-1 text-xs font-medium text-[#EA580C]">
                  {member.experience}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Registrations */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <h2 className="font-serif text-3xl font-semibold text-[#0B1E33]">
          Certifications &amp; Travel Standards
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className="rounded-3xl border border-[#E5DFD3] bg-white p-6 shadow-xs"
            >
              <ShieldCheck className="h-7 w-7 text-[#0D6E6E]" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-lg font-semibold text-[#0B1E33]">
                {cert.title}
              </h3>
              <p className="mt-2 text-sm text-[#475569]">{cert.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#0B1E33] p-8 text-white">
          <div>
            <h3 className="font-serif text-2xl font-semibold">
              Have a custom Tamil Nadu or Kerala itinerary in mind?
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Speak directly with our Kanyakumari operations desk today.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(
                "Hello Kanya and SA Travels! I read about your team and would like to plan a custom South India trip."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#EA580C] to-[#D97706] px-6 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
            <Link
              href="/packages"
              className="inline-flex items-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Browse Packages
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
