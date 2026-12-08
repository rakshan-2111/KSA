import type { Metadata } from "next";
import {
  Noto_Sans_Tamil,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { SITE_CONFIG } from "@/data/site-config";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoTamil = Noto_Sans_Tamil({
  variable: "--font-noto-tamil",
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: `${SITE_CONFIG.brandName} | Kanyakumari Tour Packages, Taxi & Kerala Tours`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "Trusted Kanyakumari travel agency since 2012. Book Kanyakumari local sightseeing, Tamil Nadu pilgrimage tours (Rameswaram, Madurai), Kerala packages (Munnar, Alleppey, Kovalam), and chauffeur-driven AC cabs & Tempo Travellers.",
  keywords: [
    "Kanyakumari tour packages",
    "Kanyakumari taxi",
    "Kanyakumari sightseeing",
    "Kanyakumari to Rameswaram Madurai tour",
    "Kanyakumari tempo traveller rental",
    "Trivandrum airport to Kanyakumari cab",
    "Kanya and SA Travels",
  ],
  openGraph: {
    title: `${SITE_CONFIG.brandName} — Discover Kanyakumari & Beyond`,
    description:
      "Curated Kanyakumari sightseeing, Tamil Nadu temple circuits, Kerala backwaters & hills, and verified AC taxi fleets.",
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.brandName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1542523702-afedea3e2be1?auto=format&fit=crop&w=1600&q=85",
        width: 1600,
        height: 1000,
        alt: "Sunrise waves along the rocky coastline of Kanyakumari",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} | Kanyakumari Tour Packages & Taxi`,
    description:
      "Explore Kanyakumari, Rameswaram, Madurai, Munnar & Alleppey with Kanyakumari's trusted travel agency.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: SITE_CONFIG.brandName,
    description:
      "Local Kanyakumari sightseeing, Tamil Nadu & Kerala tour packages, airport/railway transfers, outstation taxi, and Tempo Traveller rentals.",
    url: SITE_CONFIG.domain,
    telephone: SITE_CONFIG.phoneDisplay,
    email: SITE_CONFIG.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.line1,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.geo.latitude,
      longitude: SITE_CONFIG.geo.longitude,
    },
    openingHours: "Mo-Su 05:30-22:30",
    priceRange: "₹₹",
    areaServed: [
      "Kanyakumari",
      "Madurai",
      "Rameswaram",
      "Munnar",
      "Alleppey",
      "Kovalam",
      "Thiruvananthapuram",
      "Kodaikanal",
      "Thekkady",
    ],
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${plusJakarta.variable} ${notoTamil.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-[#FBF9F5] text-[#0F172A]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
          <FloatingActions />
        </LanguageProvider>
      </body>
    </html>
  );
}
