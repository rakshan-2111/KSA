/**
 * Central Marketing Content: Why Choose Us, 3-Step Process, Testimonials,
 * Photo Gallery, FAQs, and About Us Team & Certifications.
 */

export const WHY_CHOOSE_US = [
  {
    id: "verified-drivers",
    title: "Verified Local Chauffeurs",
    description:
      "Police-verified, uniformed chauffeurs fluent in Tamil, English, Malayalam, and Hindi who know every temple timing and scenic shortcut.",
    iconName: "ShieldCheck" as const,
  },
  {
    id: "clean-vehicles",
    title: "Sanitised, Late-Model Fleet",
    description:
      "Well-serviced AC sedans, Innova Crystas, and Tempo Travellers inspected before every dispatch with fresh upholstery and mineral water.",
    iconName: "Sparkles" as const,
  },
  {
    id: "transparent-pricing",
    title: "100% Transparent Pricing",
    description:
      "Clear per-km and package quotes sent upfront on WhatsApp — zero last-minute fuel surcharges or hidden parking markups.",
    iconName: "BadgeIndianRupee" as const,
  },
  {
    id: "support-247",
    title: "24/7 On-Trip Concierge",
    description:
      "Direct phone and WhatsApp support from our Kanyakumari desk for early 5:00 AM sunrise pickups, late-night train delays, or itinerary tweaks.",
    iconName: "Headset" as const,
  },
  {
    id: "local-experts",
    title: "True Kanyakumari Specialists",
    description:
      "Headquartered steps from Sunset Point since 2012 — we guide you past ferry queues, temple dress codes, and authentic coastal eateries.",
    iconName: "Compass" as const,
  },
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Share Your Dates & Group Size",
    description:
      "Pick a ready package or drop your arrival station (Kanyakumari, Nagercoil, Trivandrum, or Madurai) in our quick WhatsApp planner.",
  },
  {
    step: "02",
    title: "Receive a Custom Route & Quote",
    description:
      "Within 10 minutes, our local coordinator shares vehicle photos, hotel options, and an all-inclusive breakup with no hidden charges.",
  },
  {
    step: "03",
    title: "Meet Your Chauffeur & Enjoy",
    description:
      "Confirm with a nominal booking advance. Your driver arrives 15 minutes early with a clean AC cab and local sightseeing guidance.",
  },
];

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  tripType: string;
  rating: number;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Aravind & Priya Krishnan",
    location: "Chennai, Tamil Nadu",
    tripType: "5D/4N Munnar & Alleppey Honeymoon",
    rating: 5,
    quote:
      "From watching the sunrise at Triveni Sangam to our candlelight dinner on the Alleppey houseboat, Kanya and SA Travels handled every detail effortlessly. Our driver Rajesh knew every quiet photo stop in Munnar.",
  },
  {
    id: "t2",
    name: "Dr. Subramanian Family",
    location: "Bengaluru, Karnataka",
    tripType: "3D/2N Kanyakumari – Rameswaram – Madurai",
    rating: 5,
    quote:
      "We travelled with elderly parents in an Innova Crysta. The team planned temple darshan slots so thoughtfully that my parents never felt tired or rushed. Punctual, respectful, and genuinely caring.",
  },
  {
    id: "t3",
    name: "Elena & Marcus Weber",
    location: "Munich, Germany",
    tripType: "Trivandrum Airport + Kanyakumari Heritage Tour",
    rating: 5,
    quote:
      "Picked up right on time at Trivandrum International Airport. Padmanabhapuram Palace and the ferry across to Vivekananda Rock were unforgettable. Clear English communication and spotless car.",
  },
  {
    id: "t4",
    name: "Senthil Kumar & Team",
    location: "Coimbatore, Tamil Nadu",
    tripType: "14-Seater Tempo Traveller Group Trip",
    rating: 5,
    quote:
      "Booked a 14-seater AC Tempo Traveller for our office alumni reunion. Super clean push-back seats, chilled AC even in April heat, and transparent per-km billing without any surprise charges.",
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  category: "Kanyakumari" | "Kerala" | "Temples" | "Fleet";
  src: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Thiruvalluvar Statue & Ocean Spray",
    location: "Kanyakumari, Tamil Nadu",
    category: "Kanyakumari",
    src: "/images/thiruvalluvar-statue.jpg",
    alt: "Thiruvalluvar Statue standing majestically in the sea off Kanyakumari",
  },
  {
    id: "g2",
    title: "Triveni Sangam Dawn Glow",
    location: "Sunrise Point, Kanyakumari",
    category: "Kanyakumari",
    src: "https://images.unsplash.com/photo-1542523702-afedea3e2be1?auto=format&fit=crop&w=1400&q=80",
    alt: "Golden sunrise waves rolling onto coastal rocks at Cape Comorin",
  },
  {
    id: "g3",
    title: "Alleppey Backwater Houseboat",
    location: "Alappuzha, Kerala",
    category: "Kerala",
    src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=80",
    alt: "Wooden Kerala houseboat floating on calm palm-lined waters",
  },
  {
    id: "g4",
    title: "Munnar Misty Tea Valleys",
    location: "Munnar, Kerala",
    category: "Kerala",
    src: "https://images.unsplash.com/photo-1491497895121-1334fc14d8c9?auto=format&fit=crop&w=1400&q=80",
    alt: "Emerald tea estates across misty Munnar slopes",
  },
  {
    id: "g5",
    title: "Dravidian Gopuram Artistry",
    location: "Madurai & Southern Temples",
    category: "Temples",
    src: "https://images.unsplash.com/photo-1779641830090-366bd596276f?auto=format&fit=crop&w=1400&q=80",
    alt: "Ornate multi-tiered South Indian temple gopuram",
  },
  {
    id: "g6",
    title: "Ancient Stone Pillared Mandapam",
    location: "Rameswaram & Suchindram",
    category: "Temples",
    src: "https://images.unsplash.com/photo-1677935405218-2f5bbc997c66?auto=format&fit=crop&w=1400&q=80",
    alt: "Historic carved granite pillars inside a South Indian temple",
  },
  {
    id: "g7",
    title: "Thirparappu Forest Cascades",
    location: "Kanyakumari District",
    category: "Kanyakumari",
    src: "https://images.unsplash.com/photo-1783142981221-c7993bb23c06?auto=format&fit=crop&w=1400&q=80",
    alt: "Tropical waterfall surrounded by vibrant rainforest ferns",
  },
  {
    id: "g8",
    title: "Kovalam & Arabian Sea Dusk",
    location: "Kovalam, Kerala",
    category: "Kerala",
    src: "https://images.unsplash.com/photo-1762740522491-2a4f7c754816?auto=format&fit=crop&w=1400&q=80",
    alt: "Warm golden hour light along rocky coastal cliffs",
  },
  {
    id: "g9",
    title: "Chauffeur-Driven Innova & MPVs",
    location: "Kanyakumari Dispatch Yard",
    category: "Fleet",
    src: "https://images.unsplash.com/photo-1748215210939-ad8b6c8c086d?auto=format&fit=crop&w=1200&q=80",
    alt: "Clean white touring MPV maintained by Kanya and SA Travels",
  },
  {
    id: "g10",
    title: "Travancore Palace Craftsmanship",
    location: "Padmanabhapuram",
    category: "Temples",
    src: "https://images.unsplash.com/photo-1681201225021-458ea7fa08f8?auto=format&fit=crop&w=1400&q=80",
    alt: "Heritage Indian palace stone and timber architecture",
  },
];

export const FAQS = [
  {
    question: "How do I book a tour package or taxi with Kanya and SA Travels?",
    answer:
      "Simply fill out any quick enquiry form on our website or tap the WhatsApp button. Your trip details open directly in WhatsApp with our Kanyakumari travel desk—no lengthy registration required. We reply within 10 minutes with exact vehicle availability and a transparent quote.",
  },
  {
    question: "Do you provide airport & railway station pickups from Trivandrum, Nagercoil, and Madurai?",
    answer:
      "Yes! We operate 24/7 pickups and drops at Trivandrum International Airport (TRV — 2 hrs), Tuticorin Airport (TCR — 2 hrs), Madurai Airport (IXM — 4 hrs), Kanyakumari Railway Station (CAPE), and Nagercoil Junction (NCJ).",
  },
  {
    question: "What are the ferry timings for Vivekananda Rock Memorial & Thiruvalluvar Statue?",
    answer:
      "The Poompuhar Shipping ferry generally operates daily from 8:00 AM to 4:00 PM (subject to sea conditions). Our local drivers drop you early near the ferry jetty and advise on queue timings or online slot bookings so you catch the morning boats comfortably.",
  },
  {
    question: "Are tolls, state permits (Tamil Nadu ↔ Kerala), and driver allowances included in quotes?",
    answer:
      "In all tour packages, tolls, parking, interstate permits, and driver bata are clearly itemized upfront. For per-km taxi rentals, our online Fare Estimator breaks down base km charges and driver allowance before you book.",
  },
  {
    question: "Can I customise an itinerary for senior citizens or honeymoon couples?",
    answer:
      "Absolutely. Every tour is 100% private and flexible. For senior pilgrims we arrange minimal-walk drop points and daytime driving; for honeymooners we handpick romantic tea-valley resorts and private Alleppey houseboats.",
  },
  {
    question: "Is there any cancellation or rescheduling flexibility?",
    answer:
      "Yes. Train or flight delayed? We adjust pickup times at no extra fee. Cancellations made 7+ days prior to travel receive a full refund of the vehicle advance (hotel policies vary by resort).",
  },
];

export const ABOUT_TEAM = [
  {
    name: "Sundaravel Murugan",
    role: "Founder & Operations Lead",
    experience: "18+ years in South India coastal & pilgrimage logistics",
    bio: "Born in Kanyakumari, Sundaravel founded Kanya and SA Travels in 2012 with two sedans and a mission to give visiting families honest pricing and warm Tamil hospitality.",
  },
  {
    name: "Anitha Rajasekar",
    role: "Kerala & Honeymoon Curation Head",
    experience: "12 years in boutique resorts & custom itineraries",
    bio: "Personally vets every Munnar tea resort, Alleppey houseboat crew, and Kovalam beachfront property featured in our packages.",
  },
  {
    name: "Karthikeyan Pillai",
    role: "Fleet Safety & Pilgrim Desk Manager",
    experience: "15 years managing Tamil Nadu–Kerala highway fleets",
    bio: "Oversees weekly mechanical checks, GPS tracking, and bilingual chauffeur training across our 45+ sedans, Innovas, and coaches.",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Tamil Nadu Tourism Approved Operator",
    detail: "Registered local tour & tourist transport operator in Kanyakumari District",
  },
  {
    title: "All-India & Interstate Permit Fleet",
    detail: "Valid Tamil Nadu & Kerala commercial tourist permits on every vehicle",
  },
  {
    title: "4.9★ Verified Guest Rating",
    detail: "Consistently top-rated by 18,500+ domestic, NRI, and international visitors",
  },
  {
    title: "Zero-Surge Transparent Billing",
    detail: "Written WhatsApp itinerary & invoice guarantee before trip departure",
  },
];
