import Link from "next/link";
import { Compass, Home, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site-config";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B1E33] to-[#0D6E6E] text-amber-300 shadow-lg">
        <Compass className="h-8 w-8" aria-hidden="true" />
      </span>
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#EA580C]">
        404 • Off the Coastal Route
      </p>
      <h1 className="mt-2 font-serif text-4xl font-bold text-[#0B1E33] sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-lg text-base text-[#475569]">
        Looks like this trail wandered past Cape Comorin. Return to our home port or ask our Kanyakumari travel desk on WhatsApp for help finding your tour.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#0B1E33] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0D6E6E]"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/packages"
          className="inline-flex items-center rounded-full border border-[#E5DFD3] bg-white px-6 py-3 text-sm font-semibold text-[#0B1E33] transition hover:bg-[#F3EFE6]"
        >
          Explore Packages
        </Link>
        <a
          href={buildWhatsAppUrl("Hello Kanya and SA Travels! I need help finding a tour package.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#EA580C] to-[#D97706] px-6 py-3 text-sm font-semibold text-white"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp Desk
        </a>
      </div>
    </section>
  );
}
