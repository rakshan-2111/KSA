/**
 * Central Site Configuration for Kanya and SA Travels.
 * Edit phone numbers, email, office address, offers, and branding here.
 */

export const SITE_CONFIG = {
  brandName: "Kanya and SA Travels",
  brandShort: "Kanya & SA",
  tagline: "Where Three Oceans Meet Your Journey",
  domain: "https://kanyaandsatravels.com",
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappNumber: "919876543210", // digits only with country code
  email: "hello@kanyaandsatravels.com",
  address: {
    line1: "No. 42, Kovalam Road, Near Triveni Sangam Sunrise Point",
    city: "Kanyakumari",
    state: "Tamil Nadu",
    postalCode: "629702",
    country: "India",
    full: "No. 42, Kovalam Road, Near Triveni Sangam Sunrise Point, Kanyakumari, Tamil Nadu 629702",
  },
  workingHours: {
    office: "Daily: 5:30 AM – 10:30 PM IST",
    support: "24/7 On-Road & WhatsApp Concierge",
  },
  geo: {
    latitude: 8.0883,
    longitude: 77.5385,
    mapEmbedUrl:
      "https://www.google.com/maps?q=Kanyakumari,Tamil+Nadu,India&output=embed",
    mapDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Vivekananda+Rock+Memorial+Kanyakumari",
  },
  seasonalOffer: {
    badge: "Seasonal Offer",
    en: "Sunrise & Backwaters Season: Flat 15% OFF on 3+ Day Kanyakumari–Kerala Family & Honeymoon Packages",
    ta: "சூரிய உதய & கேரள சுற்றுலா சலுகை: 3+ நாள் குடும்ப & தேனிலவு தொகுப்புகளில் 15% தள்ளுபடி!",
    code: "TRIVENI15",
  },
  stats: [
    { value: 18500, suffix: "+", labelEn: "Happy Travellers", labelTa: "மகிழ்ச்சியான பயணிகள்" },
    { value: 32, suffix: "+", labelEn: "South India Destinations", labelTa: "தென்னிந்திய இடங்கள்" },
    { value: 14, suffix: "+", labelEn: "Years of Local Heritage", labelTa: "ஆண்டுகால அனுபவம்" },
    { value: 45, suffix: "+", labelEn: "Sanitised AC Vehicles", labelTa: "ஏசி வாகனங்கள்" },
  ],
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
  },
} as const;

/**
 * Generates a pre-filled WhatsApp click-to-chat URL.
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}
