import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { ContactForm } from "@/components/ContactForm";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Contact Us — Kanyakumari Travel Office & 24/7 WhatsApp Desk",
  description:
    "Reach Kanya and SA Travels in Kanyakumari for tour bookings, airport pickups, and taxi enquiries. Call +91 98765 43210 or visit us near Sunrise Point.",
};

export default function ContactPage() {
  return (
    <PageTransition>
      <section className="bg-gradient-to-br from-[#0B1E33] via-[#103854] to-[#0D6E6E] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
            24/7 Trip Assistance
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">
            Contact Kanya and SA Travels
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            Visit our Kanyakumari office near Triveni Sangam Sunrise Point or message our travel coordinators anytime.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Info + Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#E5DFD3] bg-white p-6 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-[#0B1E33]">
                Kanyakumari Head Office
              </h2>

              <ul className="mt-5 space-y-4 text-sm text-[#475569]">
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0D6E6E]/10 text-[#0D6E6E]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#0B1E33]">Office Address</p>
                    <p>{SITE_CONFIG.address.full}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EA580C]/10 text-[#EA580C]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#0B1E33]">Phone &amp; WhatsApp</p>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="font-semibold text-[#0D6E6E] hover:underline"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0D6E6E]/10 text-[#0D6E6E]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#0B1E33]">Email</p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-[#0D6E6E] hover:underline"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B1E33]/10 text-[#0B1E33]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#0B1E33]">Working Hours</p>
                    <p>{SITE_CONFIG.workingHours.office}</p>
                    <p className="text-xs font-medium text-[#0D6E6E]">
                      {SITE_CONFIG.workingHours.support}
                    </p>
                  </div>
                </li>
              </ul>

              <a
                href={SITE_CONFIG.geo.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#EA580C] hover:underline"
              >
                <span>Open Directions in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Google Maps Embed of Kanyakumari */}
            <div className="overflow-hidden rounded-3xl border border-[#E5DFD3] bg-white shadow-sm">
              <iframe
                src={SITE_CONFIG.geo.mapEmbedUrl}
                title="Google Map showing Kanyakumari, Tamil Nadu location of Kanya and SA Travels"
                width="600"
                height="320"
                loading="lazy"
                className="h-72 w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
