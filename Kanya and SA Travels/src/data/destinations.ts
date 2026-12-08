/**
 * Central Destinations & Local Attractions Data.
 */

export interface Attraction {
  id: string;
  name: string;
  tamilName: string;
  category: "Monument" | "Temple" | "Nature" | "Heritage";
  distanceFromCenter: string;
  bestTime: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export const KANYAKUMARI_ATTRACTIONS: Attraction[] = [
  {
    id: "vivekananda-rock",
    name: "Vivekananda Rock Memorial",
    tamilName: "விவேகானந்தர் பாறை நினைவு மண்டபம்",
    category: "Monument",
    distanceFromCenter: "500m Offshore (Ferry)",
    bestTime: "8:00 AM – 4:00 PM",
    summary:
      "Sacred mid-sea island where Swami Vivekananda attained enlightenment in 1892, surrounded by the merging waves of three oceans.",
    image:
      "https://images.unsplash.com/photo-1542523702-afedea3e2be1?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Golden waves crashing around rocky offshore islands near Kanyakumari at dawn",
  },
  {
    id: "thiruvalluvar-statue",
    name: "Thiruvalluvar Statue & Glass Bridge",
    tamilName: "திருவள்ளுவர் சிலை & கண்ணாடிப் பாலம்",
    category: "Monument",
    distanceFromCenter: "500m Offshore (Ferry)",
    bestTime: "8:00 AM – 4:00 PM",
    summary:
      "The 133-foot monolithic stone tribute to poet-philosopher Thiruvalluvar, now connected to Vivekananda Rock by India's iconic sea glass bridge.",
    image: "/images/thiruvalluvar-statue.jpg",
    imageAlt: "Monolithic Thiruvalluvar Statue overlooking the confluence of seas at Kanyakumari",
  },
  {
    id: "amman-temple",
    name: "Bhagavathy Amman Temple",
    tamilName: "பகவதி அம்மன் கோயில்",
    category: "Temple",
    distanceFromCenter: "0.2 km from Shore",
    bestTime: "4:30 AM – 12:30 PM, 4:00 PM – 8:30 PM",
    summary:
      "3,000-year-old coastal Shakti Peetha famed for the Goddess's sparkling diamond nose ring visible from the sea.",
    image:
      "https://images.unsplash.com/photo-1779641830090-366bd596276f?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Traditional South Indian carved stone temple gopuram",
  },
  {
    id: "sunrise-point",
    name: "Triveni Sangam Sunrise Point",
    tamilName: "திரிவேணி சங்கமம் சூரிய உதயம்",
    category: "Nature",
    distanceFromCenter: "Walkable Shorefront",
    bestTime: "5:45 AM – 6:30 AM",
    summary:
      "India's only mainland spot where the sun both rises over the Bay of Bengal and sets into the Arabian Sea on full-moon evenings.",
    image:
      "https://images.unsplash.com/photo-1764947808513-9c15756ebce8?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Radiant orange sunrise illuminating the rocky shoreline and ocean swells",
  },
  {
    id: "padmanabhapuram-palace",
    name: "Padmanabhapuram Palace",
    tamilName: "பத்மநாபபுரம் அரண்மனை",
    category: "Heritage",
    distanceFromCenter: "35 km (55 mins)",
    bestTime: "9:00 AM – 4:30 PM (Closed Mondays)",
    summary:
      "Asia's largest wooden palace complex built in classic Travancore rosewood and teak architecture at the foothills of Veli Hills.",
    image:
      "https://images.unsplash.com/photo-1681201225021-458ea7fa08f8?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Intricate carved heritage stone and wooden Indian palace architecture",
  },
  {
    id: "thirparappu-falls",
    name: "Thirparappu Waterfalls",
    tamilName: "திற்பரப்பு அருவி",
    category: "Nature",
    distanceFromCenter: "55 km (1 hr 20 mins)",
    bestTime: "7:00 AM – 5:30 PM",
    summary:
      "Refreshing 50-foot stepped cascade on the Kodayar River surrounded by coconut groves, boating pools, and an ancient Mahadevar shrine.",
    image:
      "https://images.unsplash.com/photo-1783142981221-c7993bb23c06?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Cascading waterfall flowing over mossy rocks inside a lush green forest",
  },
  {
    id: "mathur-aqueduct",
    name: "Mathur Hanging Aqueduct",
    tamilName: "மாத்தூர் தொட்டிப் பாலம்",
    category: "Heritage",
    distanceFromCenter: "48 km (1 hr 10 mins)",
    bestTime: "8:00 AM – 6:00 PM",
    summary:
      "One of South Asia's tallest and longest trough bridges spanning 115 feet above the Pahrali river valley between lush green hills.",
    image:
      "https://images.unsplash.com/photo-1665003739938-b7fa7c1c1bfc?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Historic stone bridge and scenic valley landscape in South India",
  },
];

export interface DestinationGuide {
  slug: string;
  name: string;
  state: "Tamil Nadu" | "Kerala";
  distanceFromKk: string;
  driveTime: string;
  idealStay: string;
  bestSeason: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const BEYOND_DESTINATIONS: DestinationGuide[] = [
  {
    slug: "madurai",
    name: "Madurai",
    state: "Tamil Nadu",
    distanceFromKk: "242 km",
    driveTime: "4 hrs via NH-44",
    idealStay: "1–2 Nights",
    bestSeason: "Oct – Mar",
    tagline: "The 2,500-Year-Old Temple City",
    description:
      "Home to the soaring polychrome gopurams of Meenakshi Amman Temple, bustling jasmine markets, and regal Nayakkar palaces.",
    highlights: ["Meenakshi Amman Temple", "Thirumalai Nayakkar Mahal", "Alagar Kovil", "Jigarthanda street food"],
    image:
      "https://images.unsplash.com/photo-1779641830090-366bd596276f?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Colourful sculpted Hindu temple tower in Madurai, Tamil Nadu",
  },
  {
    slug: "rameswaram",
    name: "Rameswaram & Dhanushkodi",
    state: "Tamil Nadu",
    distanceFromKk: "310 km",
    driveTime: "5.5 hrs Coastal Highway",
    idealStay: "1–2 Nights",
    bestSeason: "Oct – Apr",
    tagline: "Sacred Island of Corridors & Turquoise Shores",
    description:
      "Walk the world's longest pillared temple corridor at Ramanathaswamy Temple and stand at Arichal Munai where two seas gently meet.",
    highlights: ["22 Sacred Theerthams", "Pamban Sea Bridge", "Dhanushkodi Point", "Dr. APJ Kalam Memorial"],
    image:
      "https://images.unsplash.com/photo-1677935405218-2f5bbc997c66?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Historic stone temple corridor pillars in South India",
  },
  {
    slug: "munnar",
    name: "Munnar",
    state: "Kerala",
    distanceFromKk: "315 km",
    driveTime: "7 hrs",
    idealStay: "2–3 Nights",
    bestSeason: "Sep – May",
    tagline: "Emerald Tea Estates in the Clouds",
    description:
      "Winding mist-draped hairpin roads, fragrant spice gardens, Nilgiri Tahr habitats, and tranquil dams 5,200 feet above sea level.",
    highlights: ["Eravikulam National Park", "Tata Tea Museum", "Mattupetty Dam", "Top Station Viewpoint"],
    image:
      "https://images.unsplash.com/photo-1491497895121-1334fc14d8c9?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Rolling green tea plantations of Munnar draped in morning mist",
  },
  {
    slug: "alleppey",
    name: "Alleppey Backwaters",
    state: "Kerala",
    distanceFromKk: "245 km",
    driveTime: "5.5 hrs",
    idealStay: "1–2 Nights",
    bestSeason: "Sep – Mar",
    tagline: "Venice of the East on Calm Palm Lagoons",
    description:
      "Cruise gently along Vembanad Lake aboard a private wooden houseboat with freshly caught karimeen meals and swaying coconut palms.",
    highlights: ["Overnight AC Houseboat", "Shikara Canal Cruise", "Marari Beach", "Kumarakom Bird Sanctuary"],
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Traditional Kerala houseboat sailing on palm-fringed backwaters",
  },
  {
    slug: "kovalam",
    name: "Kovalam & Poovar",
    state: "Kerala",
    distanceFromKk: "82 km",
    driveTime: "1 hr 45 mins",
    idealStay: "1–2 Nights",
    bestSeason: "Oct – Mar",
    tagline: "Lighthouse Crescent Beaches & Golden Estuaries",
    description:
      "Just across the Kerala border from Kanyakumari — enjoy Ayurvedic beach resorts, red-and-white lighthouse views, and Poovar mangroves.",
    highlights: ["Lighthouse Beach", "Hawa Beach", "Poovar Mangrove Boat", "Vizhinjam Marine Aquarium"],
    image:
      "https://images.unsplash.com/photo-1762740522491-2a4f7c754816?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Golden sunset cliffs and waves along the Kovalam coast",
  },
  {
    slug: "trivandrum",
    name: "Thiruvananthapuram",
    state: "Kerala",
    distanceFromKk: "90 km",
    driveTime: "2 hrs",
    idealStay: "1 Night / Transfer",
    bestSeason: "All Year",
    tagline: "Royal Travancore Heritage & International Gateway",
    description:
      "Visit the world-famous Sree Padmanabhaswamy Temple, Napier Museum, and Shanghumugham Beach — plus seamless 24/7 TRV Airport pickups.",
    highlights: ["Sree Padmanabhaswamy Temple", "Napier Museum", "Attukal Temple", "TRV Airport Transfers"],
    image:
      "https://images.unsplash.com/photo-1713342941873-f80792de1a81?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Serene South Indian coastal shoreline near Thiruvananthapuram",
  },
  {
    slug: "kodaikanal",
    name: "Kodaikanal",
    state: "Tamil Nadu",
    distanceFromKk: "355 km",
    driveTime: "7 hrs",
    idealStay: "2–3 Nights",
    bestSeason: "Oct – Jun",
    tagline: "Princess of Hill Stations",
    description:
      "Crisp eucalyptus air, star-shaped boating lake, misty Pillar Rocks, and historic walking trails along the Palani Hills ridge.",
    highlights: ["Kodai Lake", "Coaker's Walk", "Pillar Rocks", "Pine Forest & Silver Cascade"],
    image:
      "https://images.unsplash.com/photo-1748753777924-fc373a37cbd5?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Misty mountain landscape in the Western Ghats of Tamil Nadu",
  },
  {
    slug: "thekkady",
    name: "Thekkady (Periyar)",
    state: "Kerala",
    distanceFromKk: "265 km",
    driveTime: "6 hrs",
    idealStay: "1–2 Nights",
    bestSeason: "Sep – Apr",
    tagline: "Wild Elephant Trails & Cardamom Hills",
    description:
      "Boat silently across Periyar Tiger Reserve lake to spot wild elephants, walk organic pepper & cardamom farms, and watch Kalaripayattu.",
    highlights: ["Periyar Lake Boat Safari", "Spice Plantation Tour", "Gavi Eco-Trail", "Kathakali Theatre"],
    image:
      "https://images.unsplash.com/photo-1777532895247-19b598f7c39b?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Lush misty hills and emerald greenery of Periyar Thekkady",
  },
];

export const MARQUEE_DESTINATIONS = [
  "Kanyakumari",
  "Vivekananda Rock",
  "Rameswaram",
  "Madurai",
  "Munnar",
  "Alleppey Backwaters",
  "Kovalam",
  "Thiruvananthapuram",
  "Thekkady",
  "Kodaikanal",
  "Padmanabhapuram",
  "Thirparappu Falls",
];
