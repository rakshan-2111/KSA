/**
 * Central Fleet & Taxi Rental Data for Kanya and SA Travels.
 * Edit vehicle rates, capacities, and popular route distances here.
 */

export interface Vehicle {
  id: string;
  name: string;
  models: string;
  category: "Sedan" | "SUV" | "Premium MPV" | "Tempo Traveller" | "Mini Bus";
  capacity: string;
  seats: number;
  luggage: string;
  ac: boolean;
  perKmRate: number; // INR per km for outstation
  perDayMinKm: number; // minimum km/day billed
  localPackage8Hr: number; // 8 Hr / 80 Km Kanyakumari local rate
  driverBatta: number; // daily driver allowance
  image: string;
  imageAlt: string;
  features: string[];
  idealFor: string;
}

export const FLEET_VEHICLES: Vehicle[] = [
  {
    id: "sedan-dzire",
    name: "Executive AC Sedan",
    models: "Swift Dzire / Toyota Etios",
    category: "Sedan",
    capacity: "4 Passengers + Driver",
    seats: 4,
    luggage: "2 Large + 2 Cabin Bags",
    ac: true,
    perKmRate: 14,
    perDayMinKm: 250,
    localPackage8Hr: 2200,
    driverBatta: 400,
    image:
      "https://images.unsplash.com/photo-1790137751714-476f99f978bf?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Clean white executive sedan driving along a tree-lined coastal road",
    features: ["Dual-Zone AC", "Music & Bluetooth", "First-Aid Kit", "Verified Highway Driver"],
    idealFor: "Couples, solo travellers, and Trivandrum/Madurai airport transfers",
  },
  {
    id: "suv-ertiga",
    name: "Family Comfort SUV",
    models: "Maruti Ertiga / Kia Carens",
    category: "SUV",
    capacity: "6 Passengers + Driver",
    seats: 6,
    luggage: "3 Large + 3 Cabin Bags",
    ac: true,
    perKmRate: 17,
    perDayMinKm: 250,
    localPackage8Hr: 2800,
    driverBatta: 450,
    image:
      "https://images.unsplash.com/photo-1560996667-33386f60e00b?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Spacious family SUV suited for South India highway and ghat road trips",
    features: ["Rear AC Vents", "Foldable Luggage Row", "USB Charging", "Hill-Assist Control"],
    idealFor: "Families of 4–6 touring Kanyakumari, Kovalam, and Madurai",
  },
  {
    id: "innova-crysta",
    name: "Toyota Innova Crysta",
    models: "Innova Crysta 7+1 / Captain Seats",
    category: "Premium MPV",
    capacity: "7 Passengers + Driver",
    seats: 7,
    luggage: "4 Large + 3 Cabin Bags",
    ac: true,
    perKmRate: 21,
    perDayMinKm: 250,
    localPackage8Hr: 3400,
    driverBatta: 500,
    image:
      "https://images.unsplash.com/photo-1748215210939-ad8b6c8c086d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "White premium MPV taxi ready for chauffeur-driven outstation tours",
    features: ["Plush Captain Seats", "Extra Legroom", "Roof Carrier Option", "Whisper-Quiet Cabin"],
    idealFor: "Senior pilgrims, NRI guests, and multi-day Munnar/Rameswaram tours",
  },
  {
    id: "tempo-traveller",
    name: "AC Tempo Traveller",
    models: "Force Traveller 12 / 14 / 17 Seater",
    category: "Tempo Traveller",
    capacity: "12–17 Passengers + Driver",
    seats: 14,
    luggage: "12+ Large Suitcases (Roof + Rear)",
    ac: true,
    perKmRate: 27,
    perDayMinKm: 300,
    localPackage8Hr: 4800,
    driverBatta: 650,
    image:
      "https://images.unsplash.com/photo-1780548170562-86593e10636e?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Group expedition tour vehicle ready for Tamil Nadu and Kerala hill routes",
    features: ["High-Back Push Seats", "Individual AC Louvers", "LED TV & Mic", "Wide Panoramic Glass"],
    idealFor: "Joint families, temple pilgrimage groups, and friends outings",
  },
  {
    id: "mini-bus",
    name: "Luxury Mini Coach Bus",
    models: "25 / 32-Seater BharatBenz / SML AC",
    category: "Mini Bus",
    capacity: "25–32 Passengers + Crew",
    seats: 25,
    luggage: "Full Under-Bay Luggage Hold",
    ac: true,
    perKmRate: 38,
    perDayMinKm: 300,
    localPackage8Hr: 7500,
    driverBatta: 800,
    image:
      "https://images.unsplash.com/photo-1517606400858-ba377e7e66d7?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Luxury air-conditioned tour coach bus on a scenic highway",
    features: ["2x2 Reclining Seats", "PA System", "Air Suspension", "Dedicated Luggage Bay"],
    idealFor: "College tours, wedding transport, corporate retreats & large yatras",
  },
];

export interface PopularRoute {
  id: string;
  label: string;
  roundTripKm: number;
  suggestedDays: number;
  notes: string;
}

export const POPULAR_ROUTES: PopularRoute[] = [
  {
    id: "kk-local",
    label: "Kanyakumari Local + Padmanabhapuram & Falls",
    roundTripKm: 130,
    suggestedDays: 1,
    notes: "Covers Sunrise Point, Rock ferry drop, Palace, Mathur & Thirparappu",
  },
  {
    id: "kk-trivandrum",
    label: "Kanyakumari ↔ Trivandrum / Kovalam (Round Trip)",
    roundTripKm: 210,
    suggestedDays: 1,
    notes: "Airport transfers or 1-day Kovalam + Padmanabhaswamy Temple trip",
  },
  {
    id: "kk-rameswaram",
    label: "Kanyakumari ↔ Rameswaram ↔ Madurai",
    roundTripKm: 780,
    suggestedDays: 3,
    notes: "Classic 3-day Tamil Nadu pilgrimage circuit",
  },
  {
    id: "kk-munnar",
    label: "Kanyakumari ↔ Munnar ↔ Thekkady ↔ Alleppey",
    roundTripKm: 1050,
    suggestedDays: 5,
    notes: "Complete Kerala hills & backwaters circuit",
  },
  {
    id: "kk-kodaikanal",
    label: "Kanyakumari ↔ Kodaikanal ↔ Madurai",
    roundTripKm: 720,
    suggestedDays: 3,
    notes: "Cool Western Ghats escape + Meenakshi temple",
  },
];
