/**
 * Central Tour Packages Data for Kanya and SA Travels.
 * Edit, add, or reorder packages here without touching UI components.
 */

export type PackageCategory = "family" | "honeymoon" | "pilgrimage" | "group";

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  stay: string;
  meals: string;
}

export interface TourPackage {
  slug: string;
  title: string;
  tamilTitle: string;
  subtitle: string;
  category: PackageCategory;
  durationDays: number;
  durationLabel: string;
  startingPrice: number;
  originalPrice: number;
  badge?: string;
  featured: boolean;
  trending?: boolean;
  heroImage: string;
  heroAlt: string;
  gallery: { src: string; alt: string }[];
  destinations: string[];
  highlights: string[];
  overview: string;
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
}

export const TOUR_PACKAGES: TourPackage[] = [
  {
    slug: "kanyakumari-sunrise-heritage-day-tour",
    title: "Kanyakumari Sunrise & Heritage Circuit",
    tamilTitle: "கன்னியாகுமரி சூரிய உதயம் & பாரம்பரிய சுற்றுலா",
    subtitle: "Triveni Sangam, Vivekananda Rock, Padmanabhapuram Palace & Falls",
    category: "family",
    durationDays: 1,
    durationLabel: "1 Full Day (12 Hrs)",
    startingPrice: 2499,
    originalPrice: 2999,
    badge: "Most Booked",
    featured: true,
    trending: true,
    heroImage: "/images/thiruvalluvar-statue.jpg",
    heroAlt: "Thiruvalluvar Statue and coastal ocean waters at Kanyakumari",
    gallery: [
      {
        src: "/images/thiruvalluvar-statue.jpg",
        alt: "Thiruvalluvar Statue standing tall off the Kanyakumari coast",
      },
      {
        src: "https://images.unsplash.com/photo-1542523702-afedea3e2be1?auto=format&fit=crop&w=1400&q=80",
        alt: "Golden hour ocean waves along the rocky Cape Comorin coastline",
      },
      {
        src: "https://images.unsplash.com/photo-1783142981221-c7993bb23c06?auto=format&fit=crop&w=1400&q=80",
        alt: "Lush tropical cascades reminiscent of Thirparappu Waterfalls",
      },
    ],
    destinations: ["Kanyakumari", "Padmanabhapuram", "Thirparappu", "Mathur"],
    highlights: [
      "5:45 AM Sunrise at Triveni Sangam Point",
      "Ferry priority cue guidance to Vivekananda Rock & Thiruvalluvar Glass Bridge",
      "Asia's largest wooden Padmanabhapuram Palace",
      "Thirparappu Waterfalls & Mathur Hanging Aqueduct",
    ],
    overview:
      "Experience the essence of India's southern tip in one seamlessly paced private chauffeur tour. Begin before dawn where the Bay of Bengal, Indian Ocean, and Arabian Sea converge, then journey inland to royal Travancore teakwood heritage, cascading waterfalls, and panoramic Western Ghats valleys.",
    itinerary: [
      {
        day: 1,
        title: "Dawn Sangam, Offshore Monuments & Inland Marvels",
        description:
          "5:30 AM pickup from your Kanyakumari hotel or railway station. Witness sunrise at Triveni Sangam, visit Bhagavathy Amman Temple, and board the morning ferry to Vivekananda Rock Memorial and Thiruvalluvar Statue. Post-lunch drive through lush rubber estates to Padmanabhapuram Palace, Mathur Hanging Aqueduct, and Thirparappu Falls before returning for sunset view.",
        stay: "Day Excursion (Optional hotel add-on)",
        meals: "Breakfast stop & traditional coastal lunch recommendations",
      },
    ],
    inclusions: [
      "Private AC Sedan / SUV with experienced local bilingual driver",
      "Hotel, railway station, or Kovalam/Trivandrum pickup & drop",
      "Parking, toll charges, and driver allowance included",
      "Bottled mineral water and itinerary timing assistance",
    ],
    exclusions: [
      "Ferry & monument entry tickets (actuals)",
      "Meals and personal expenses",
      "Camera fees at palaces or temples",
    ],
  },
  {
    slug: "triveni-pilgrimage-rameswaram-madurai",
    title: "Sacred South: Kanyakumari, Rameswaram & Madurai",
    tamilTitle: "ஆன்மீக சுற்றுலா: கன்னியாகுமரி - ராமேஸ்வரம் - மதுரை",
    subtitle: "3-Temple Heritage Trail Across Southern Tamil Nadu",
    category: "pilgrimage",
    durationDays: 3,
    durationLabel: "3 Days / 2 Nights",
    startingPrice: 9499,
    originalPrice: 11200,
    badge: "Pilgrim Favourite",
    featured: true,
    trending: true,
    heroImage:
      "https://images.unsplash.com/photo-1779641830090-366bd596276f?auto=format&fit=crop&w=1400&q=80",
    heroAlt: "Ornate South Indian Dravidian temple gopuram towering against the sky",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1779641830090-366bd596276f?auto=format&fit=crop&w=1400&q=80",
        alt: "Vibrant sculpted temple gopuram in Madurai style",
      },
      {
        src: "https://images.unsplash.com/photo-1677935405218-2f5bbc997c66?auto=format&fit=crop&w=1400&q=80",
        alt: "Ancient stone temple corridor pillars in Tamil Nadu",
      },
      {
        src: "https://images.unsplash.com/photo-1713342941873-f80792de1a81?auto=format&fit=crop&w=1400&q=80",
        alt: "Serene coastal horizon at Rameswaram and Kanyakumari",
      },
    ],
    destinations: ["Kanyakumari", "Tiruchendur", "Rameswaram", "Dhanushkodi", "Madurai"],
    highlights: [
      "Triveni Sangam & Bhagavathy Amman Darshan",
      "22 Sacred Theertham bath guidance at Ramanathaswamy Temple",
      "Dhanushkodi Arichal Munai (Land's End) excursion",
      "Madurai Meenakshi Amman Evening Aarti & Thirumalai Nayakkar Mahal",
    ],
    overview:
      "Designed especially for families and senior pilgrims seeking unhurried temple timings, our flagship pilgrimage circuit connects India's southernmost Shakti Peetha with the Jyotirlinga island of Rameswaram and the cultural capital of Madurai.",
    itinerary: [
      {
        day: 1,
        title: "Kanyakumari Sunrise & Coastal Drive to Rameswaram",
        description:
          "Morning sunrise & Vivekananda Rock visit, followed by darshan at Bhagavathy Amman Temple. Depart via the scenic East Coast road (optional Tiruchendur Murugan Temple stop) to reach Rameswaram by evening.",
        stay: "3-Star Heritage Stay near Rameswaram Temple",
        meals: "Breakfast",
      },
      {
        day: 2,
        title: "Rameswaram 22 Theerthams, Dhanushkodi & Drive to Madurai",
        description:
          "Early morning holy bath at Agni Theertham and Ramanathaswamy Temple darshan. Explore Pamban Bridge viewpoints, APJ Abdul Kalam Memorial, and Dhanushkodi tip before driving to Madurai.",
        stay: "Boutique Hotel near Meenakshi Temple, Madurai",
        meals: "Breakfast",
      },
      {
        day: 3,
        title: "Madurai Meenakshi Amman Temple & Departure",
        description:
          "Morning darshan at Meenakshi Sundareswarar Temple, stroll past the Hall of Thousand Pillars and Thirumalai Nayakkar Palace, then drop at Madurai Airport / Railway Junction or return to Kanyakumari.",
        stay: "Tour Concludes",
        meals: "Breakfast",
      },
    ],
    inclusions: [
      "AC Sedan / Innova Crysta with temple-timing expert chauffeur",
      "2 nights twin/family accommodation with breakfast",
      "All interstate/state permits, tolls, and parking",
      "Senior-citizen friendly temple drop-off coordination",
    ],
    exclusions: [
      "Special darshan tickets & Dhanushkodi local shuttle if applicable",
      "Lunches, dinners & personal offerings",
      "Airfare or train tickets",
    ],
  },
  {
    slug: "kerala-hills-backwaters-honeymoon",
    title: "Misty Munnar, Thekkady & Alleppey Houseboat",
    tamilTitle: "கேரள தேனிலவு: மூணாறு - தேக்கடி - ஆலப்புழா படகு வீடு",
    subtitle: "Romantic Western Ghats & Backwater Escape from Kanyakumari / Trivandrum",
    category: "honeymoon",
    durationDays: 5,
    durationLabel: "5 Days / 4 Nights",
    startingPrice: 18999,
    originalPrice: 22499,
    badge: "Honeymoon Special",
    featured: true,
    trending: true,
    heroImage:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=80",
    heroAlt: "Traditional wooden Kerala houseboat cruising calm palm-lined Alleppey backwaters",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=80",
        alt: "Private Kerala houseboat gliding through Alleppey backwaters",
      },
      {
        src: "https://images.unsplash.com/photo-1491497895121-1334fc14d8c9?auto=format&fit=crop&w=1400&q=80",
        alt: "Emerald rolling tea plantations in Munnar hills",
      },
      {
        src: "https://images.unsplash.com/photo-1777532895247-19b598f7c39b?auto=format&fit=crop&w=1400&q=80",
        alt: "Mist drifting across Munnar mountain roads",
      },
    ],
    destinations: ["Kanyakumari", "Munnar", "Thekkady", "Alleppey", "Kovalam"],
    highlights: [
      "Candlelight houseboat dinner on Alleppey backwaters",
      "Private tea-estate resort stay in misty Munnar",
      "Periyar Lake wildlife boat cruise & spice plantation walk",
      "Flower bed decor & honeymoon cake included",
    ],
    overview:
      "Wake up to ocean sunrises in Kanyakumari and unwind in cloud-kissed tea valleys of Munnar, spice-scented Periyar forests, and a private luxury Kettuvallam houseboat in Alleppey. Crafted for newlyweds and couples who value privacy and scenic pacing.",
    itinerary: [
      {
        day: 1,
        title: "Kanyakumari / Trivandrum Pickup to Munnar Hills",
        description:
          "Scenic drive ascending into the Cardamom Hills via Cheeyappara and Valara waterfalls. Evening check-in to your hillside tea-valley resort with bonfire option.",
        stay: "Boutique Tea-Valley Resort, Munnar",
        meals: "Welcome drink & Dinner",
      },
      {
        day: 2,
        title: "Munnar Eravikulam, Mattupetty & Echo Point",
        description:
          "Explore Eravikulam National Park, Tea Museum, Mattupetty Dam, Kundala Lake boating, and Top Station sunset viewpoint.",
        stay: "Boutique Tea-Valley Resort, Munnar",
        meals: "Breakfast",
      },
      {
        day: 3,
        title: "Munnar to Thekkady Spice Trails & Periyar Lake",
        description:
          "Drive through cardamom estates to Thekkady. Afternoon Periyar Wildlife Sanctuary boat ride, spice garden tour, and traditional Kathakali & Kalaripayattu show.",
        stay: "Jungle View Eco Resort, Thekkady",
        meals: "Breakfast",
      },
      {
        day: 4,
        title: "Alleppey Private Luxury Houseboat Cruise",
        description:
          "Board your exclusive 1-bedroom AC houseboat at 12:00 PM. Glide past emerald paddy fields, coconut lagoons, and village canals with freshly prepared Kerala meals onboard.",
        stay: "Private Premium AC Houseboat, Alleppey",
        meals: "Breakfast, Lunch, Evening Tea & Candlelight Dinner",
      },
      {
        day: 5,
        title: "Morning Backwater Breeze & Departure",
        description:
          "Disembark after breakfast at 9:00 AM. Optional Kovalam beach stop or direct transfer to Cochin / Trivandrum Airport or Kanyakumari.",
        stay: "Tour Concludes",
        meals: "Breakfast",
      },
    ],
    inclusions: [
      "Private AC Sedan / SUV throughout the trip",
      "3 nights luxury hill & forest resorts + 1 night private houseboat",
      "All meals onboard the Alleppey houseboat",
      "Complimentary honeymoon bed decoration & cake",
    ],
    exclusions: [
      "Periyar boating & Eravikulam entry tickets",
      "Cultural show tickets & personal expenses",
    ],
  },
  {
    slug: "grand-tamilnadu-kerala-explorer",
    title: "Grand Kanyakumari, Madurai, Munnar & Kovalam",
    tamilTitle: "மெகா சுற்றுலா: கன்னியாகுமரி - மதுரை - மூணாறு - கோவளம்",
    subtitle: "The Ultimate 7-Day Two-State Cultural & Nature Odyssey",
    category: "family",
    durationDays: 7,
    durationLabel: "7 Days / 6 Nights",
    startingPrice: 24500,
    originalPrice: 28900,
    badge: "Best Value",
    featured: true,
    heroImage:
      "https://images.unsplash.com/photo-1491497895121-1334fc14d8c9?auto=format&fit=crop&w=1400&q=80",
    heroAlt: "Panoramic green tea plantations stretching across Munnar hills in South India",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1491497895121-1334fc14d8c9?auto=format&fit=crop&w=1400&q=80",
        alt: "Munnar tea estates under soft morning clouds",
      },
      {
        src: "https://images.unsplash.com/photo-1762740522491-2a4f7c754816?auto=format&fit=crop&w=1400&q=80",
        alt: "Golden light over Kovalam coastal cliffs and Arabian Sea",
      },
      {
        src: "https://images.unsplash.com/photo-1779641830090-366bd596276f?auto=format&fit=crop&w=1400&q=80",
        alt: "Dravidian temple towers of Tamil Nadu",
      },
    ],
    destinations: ["Madurai", "Rameswaram", "Kanyakumari", "Kovalam", "Trivandrum", "Munnar"],
    highlights: [
      "Complete Tamil Nadu heritage + Kerala hills & beaches",
      "Ideal pacing for multi-generation families & NRI visitors",
      "Sunrise in Kanyakumari & Sunset at Kovalam Lighthouse Beach",
      "Padmanabhaswamy Temple & Napier Museum visit in Trivandrum",
    ],
    overview:
      "Why choose between temples, beaches, and mist-wrapped hills when you can experience all three without rushing? Our signature 7-day itinerary bridges Tamil Nadu's ancient temple towns with Kanyakumari's confluence and Kerala's coast and mountains.",
    itinerary: [
      {
        day: 1,
        title: "Arrival in Madurai & Meenakshi Sundareswarar Darshan",
        description: "Airport/railway pickup in Madurai, hotel check-in, Thirumalai Nayakkar Palace, and evening Meenakshi Temple ceremony.",
        stay: "4-Star Hotel, Madurai",
        meals: "Dinner",
      },
      {
        day: 2,
        title: "Rameswaram Excursion & Pamban Sea Bridge",
        description: "Full-day spiritual & coastal journey to Rameswaram, Dhanushkodi ghost town, and Pamban Bridge.",
        stay: "Coastal Resort, Rameswaram",
        meals: "Breakfast",
      },
      {
        day: 3,
        title: "Rameswaram to Kanyakumari — Cape Comorin Sunset",
        description: "Drive south to Kanyakumari. Evening Triveni Sangam Sunset, Gandhi Mandapam, and coastal handicraft bazaar.",
        stay: "Sea-View Resort, Kanyakumari",
        meals: "Breakfast",
      },
      {
        day: 4,
        title: "Kanyakumari Sunrise, Vivekananda Rock & Kovalam",
        description: "Sunrise darshan, ferry to Vivekananda Rock & Thiruvalluvar Statue, Padmanabhapuram Palace en route to Kovalam Beach.",
        stay: "Beachfront Resort, Kovalam",
        meals: "Breakfast",
      },
      {
        day: 5,
        title: "Trivandrum Heritage & Drive to Munnar",
        description: "Morning visit to Sree Padmanabhaswamy Temple & Kuthiramalika Palace before ascending to Munnar hills.",
        stay: "Tea-Valley Resort, Munnar",
        meals: "Breakfast",
      },
      {
        day: 6,
        title: "Full Day Munnar Sightseeing",
        description: "Eravikulam National Park, Tea Museum, Rose Garden, Mattupetty Dam, and Kundala Lake.",
        stay: "Tea-Valley Resort, Munnar",
        meals: "Breakfast",
      },
      {
        day: 7,
        title: "Departure Drop at Cochin / Trivandrum / Kanyakumari",
        description: "Leisurely breakfast with spice shopping stop and timely airport/railway transfer.",
        stay: "Tour Concludes",
        meals: "Breakfast",
      },
    ],
    inclusions: [
      "Dedicated Toyota Innova / Ertiga for 7 days",
      "6 nights curated 3★/4★ hotels with daily breakfast",
      "Interstate Kerala & Tamil Nadu road taxes, tolls & parking",
      "24/7 trip manager support over WhatsApp",
    ],
    exclusions: [
      "Monument tickets & boating charges",
      "Meals not listed in the itinerary",
    ],
  },
  {
    slug: "kovalam-trivandrum-poovar-coastal-retreat",
    title: "Kanyakumari, Kovalam & Poovar Backwater Escape",
    tamilTitle: "கன்னியாகுமரி - கோவளம் - பூவார் கடற்கரை சுற்றுலா",
    subtitle: "2-Day Sun, Sand & Golden Beach Lagoon Getaway",
    category: "family",
    durationDays: 2,
    durationLabel: "2 Days / 1 Night",
    startingPrice: 5499,
    originalPrice: 6500,
    featured: false,
    heroImage:
      "https://images.unsplash.com/photo-1762740522491-2a4f7c754816?auto=format&fit=crop&w=1400&q=80",
    heroAlt: "Golden sunlight glowing across coastal rocks and Arabian Sea waves",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1762740522491-2a4f7c754816?auto=format&fit=crop&w=1400&q=80",
        alt: "Kovalam shoreline at golden sunset",
      },
      {
        src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=80",
        alt: "Mangrove backwater boat ride near Poovar Island",
      },
    ],
    destinations: ["Kanyakumari", "Padmanabhapuram", "Poovar", "Kovalam", "Trivandrum"],
    highlights: [
      "Poovar Estuary Golden Sand Beach & Mangrove Boat Cruise",
      "Kovalam Lighthouse & Hawa Beach evening walk",
      "Padmanabhapuram Wooden Palace & Suchindram Temple",
      "Trivandrum Airport / Central Railway seamless drop",
    ],
    overview:
      "Just 90 minutes across the Kerala border from Kanyakumari lies a tranquil world of mangrove estuaries, golden sandbars, and crescent beaches. Ideal as a weekend trip or Trivandrum airport extension.",
    itinerary: [
      {
        day: 1,
        title: "Kanyakumari to Poovar Backwaters & Kovalam Sunset",
        description:
          "Morning pickup from Kanyakumari, visit Suchindram Thanumalayan Temple & Padmanabhapuram Palace. Reach Poovar for a serene mangrove boat ride to Golden Sand Beach, then check in at Kovalam.",
        stay: "Seaside Resort, Kovalam",
        meals: "Breakfast",
      },
      {
        day: 2,
        title: "Trivandrum Padmanabhaswamy Temple & Drop",
        description:
          "Morning stroll by Kovalam Lighthouse, visit Sree Padmanabhaswamy Temple & Zoo/Museum, followed by drop at Trivandrum Airport or back to Kanyakumari.",
        stay: "Tour Concludes",
        meals: "Breakfast",
      },
    ],
    inclusions: [
      "Private AC vehicle for 2 days",
      "1 night coastal resort stay with breakfast",
      "Interstate Kerala permit & toll charges",
    ],
    exclusions: [
      "Poovar boating fees (approx. ₹1,500–₹2,000 per boat)",
      "Entry tickets & lunches",
    ],
  },
  {
    slug: "kodaikanal-madurai-misty-retreat",
    title: "Kodaikanal Princess of Hills & Madurai Tour",
    tamilTitle: "கொடைக்கானல் மலைவாசஸ்தலம் & மதுரை சுற்றுலா",
    subtitle: "Pine Forests, Pillar Rocks, Coaker's Walk & Temple Heritage",
    category: "honeymoon",
    durationDays: 4,
    durationLabel: "4 Days / 3 Nights",
    startingPrice: 13800,
    originalPrice: 16200,
    featured: false,
    heroImage:
      "https://images.unsplash.com/photo-1748753777924-fc373a37cbd5?auto=format&fit=crop&w=1400&q=80",
    heroAlt: "Misty mountain slopes wrapped in morning clouds reminiscent of Kodaikanal",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1748753777924-fc373a37cbd5?auto=format&fit=crop&w=1400&q=80",
        alt: "Soft mist rolling over lush South Indian hills",
      },
      {
        src: "https://images.unsplash.com/photo-1779641830090-366bd596276f?auto=format&fit=crop&w=1400&q=80",
        alt: "Sculpted temple tower in Madurai",
      },
    ],
    destinations: ["Kanyakumari", "Madurai", "Kodaikanal"],
    highlights: [
      "Star-shaped Kodaikanal Lake boating & cycling",
      "Coaker's Walk, Bryant Park & Pine Forest",
      "Pillar Rocks, Guna Caves & Silver Cascade Falls",
      "Madurai Meenakshi Amman Darshan",
    ],
    overview:
      "Escape the coastal warmth into the cool 7,000-foot mist of Kodaikanal. Pair tranquil pine forests and lakeside evenings with a heritage stop in Madurai.",
    itinerary: [
      {
        day: 1,
        title: "Kanyakumari to Kodaikanal Ascent",
        description: "Early morning departure via Tirunelveli and Madurai plains ascending to Kodaikanal past Silver Cascade Waterfall.",
        stay: "Hilltop Cottage / Resort, Kodaikanal",
        meals: "Dinner",
      },
      {
        day: 2,
        title: "Kodaikanal Valley & Forest Trail",
        description: "Visit Pillar Rocks, Guna Caves, Moir Point, Pine Forest, and Green Valley View. Evening stroll along Coaker's Walk.",
        stay: "Hilltop Cottage / Resort, Kodaikanal",
        meals: "Breakfast",
      },
      {
        day: 3,
        title: "Kodaikanal Lake to Madurai",
        description: "Morning pedal boating on Kodai Lake & Bryant Park. Afternoon drive down to Madurai for evening temple darshan.",
        stay: "City Hotel, Madurai",
        meals: "Breakfast",
      },
      {
        day: 4,
        title: "Madurai Heritage & Departure",
        description: "Visit Thirumalai Nayakkar Mahal and Gandhi Museum before airport/railway drop or return to Kanyakumari.",
        stay: "Tour Concludes",
        meals: "Breakfast",
      },
    ],
    inclusions: [
      "Private hill-certified AC vehicle & experienced ghat driver",
      "3 nights accommodation with breakfast",
      "Tolls, hill entry fees & parking",
    ],
    exclusions: [
      "Boating, cycle rental & entry tickets",
      "Personal expenses & lunches",
    ],
  },
  {
    slug: "group-tempo-traveller-south-india-circuit",
    title: "Group & College Tempo Traveller South Circuit",
    tamilTitle: "குழு சுற்றுலா: டெம்போ டிராவலர் & மினி பஸ் பேக்கேஜ்",
    subtitle: "Customisable 4-Day Package for Families, Pilgrims & Corporate Teams (10–25 Pax)",
    category: "group",
    durationDays: 4,
    durationLabel: "4 Days / 3 Nights",
    startingPrice: 6999,
    originalPrice: 8200,
    badge: "Group Value",
    featured: false,
    heroImage:
      "https://images.unsplash.com/photo-1764012393710-be2d33971ac0?auto=format&fit=crop&w=1400&q=80",
    heroAlt: "Green mountain tea terraces and scenic highland roads in South India",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1764012393710-be2d33971ac0?auto=format&fit=crop&w=1400&q=80",
        alt: "Scenic tea valley landscape for group road trips",
      },
      {
        src: "https://images.unsplash.com/photo-1780548170562-86593e10636e?auto=format&fit=crop&w=1200&q=80",
        alt: "Comfortable highway tour vehicle in mountain terrain",
      },
    ],
    destinations: ["Kanyakumari", "Thirparappu", "Trivandrum", "Varkala", "Thekkady"],
    highlights: [
      "Push-back luxury seats with roof carrier & music system",
      "Group-friendly resort blocks & buffet meal stops",
      "Kanyakumari Sunrise + Varkala Cliff + Thekkady Safari",
      "Dedicated tour coordinator on WhatsApp",
    ],
    overview:
      "Travelling with extended family, wedding guests, or office colleagues? Our 12-to-25 seater Force Tempo Travellers and Mini Buses keep everyone together comfortably with luggage racks, charging ports, and spacious legroom.",
    itinerary: [
      {
        day: 1,
        title: "Kanyakumari Sightseeing & Sunset",
        description: "Group pickup from Nagercoil/Kanyakumari Junction. Cover Vivekananda Rock, Thiruvalluvar Statue, Wax Museum & Sunset Point.",
        stay: "Group Resort, Kanyakumari",
        meals: "Breakfast & Dinner",
      },
      {
        day: 2,
        title: "Thirparappu Falls, Mathur Aqueduct & Varkala Cliff",
        description: "Refresh at Thirparappu Waterfalls, walk Mathur Aqueduct, and enjoy evening café sunset along Varkala North Cliff.",
        stay: "Cliffside Group Hotel, Varkala",
        meals: "Breakfast",
      },
      {
        day: 3,
        title: "Varkala to Thekkady Spice Country",
        description: "Drive up to Thekkady for Periyar Lake boating, group jeep trail optional add-on, and campfire evening.",
        stay: "Group Resort, Thekkady",
        meals: "Breakfast & Dinner",
      },
      {
        day: 4,
        title: "Return Transfer",
        description: "Morning spice shopping and smooth drop back at Madurai, Trivandrum, or Kanyakumari.",
        stay: "Tour Concludes",
        meals: "Breakfast",
      },
    ],
    inclusions: [
      "12 / 17 / 25-Seater AC Tempo Traveller or Mini Bus",
      "3 nights twin/triple sharing group rooms",
      "All tolls, state taxes & driver bata",
    ],
    exclusions: [
      "Entry tickets, boating & jeep safari fees",
      "Lunches & personal expenses",
    ],
  },
];

export function getPackageBySlug(slug: string): TourPackage | undefined {
  return TOUR_PACKAGES.find((pkg) => pkg.slug === slug);
}
