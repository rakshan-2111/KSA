/**
 * Bilingual UI dictionary (English & Tamil) for main navigation,
 * hero section, quick enquiry bar, section headers, and CTAs.
 */

export type Language = "en" | "ta";

export const TRANSLATIONS = {
  en: {
    nav: {
      home: "Home",
      packages: "Tour Packages",
      vehicles: "Vehicles & Taxi",
      destinations: "Destinations",
      gallery: "Gallery",
      about: "About Us",
      contact: "Contact",
      bookNow: "Book Now",
      whatsapp: "WhatsApp Us",
      callUs: "Call Now",
    },
    hero: {
      eyebrow: "Kanyakumari's Trusted Travel Partner Since 2012",
      headline: "Discover Kanyakumari & Beyond",
      subheadline:
        "Where three oceans meet the golden sunrise. Curated Tamil Nadu & Kerala tour packages, local sightseeing, and chauffeur-driven luxury taxis crafted for families, pilgrims, and explorers.",
      ctaPrimary: "Plan My Trip",
      ctaSecondary: "WhatsApp Us",
      trendingLabel: "Trending Trips",
      trendingTrip: "3D/2N Kanyakumari • Rameswaram • Madurai Pilgrimage",
    },
    quickEnquiry: {
      title: "Instant Trip Quote on WhatsApp",
      destination: "Destination / Package",
      date: "Travel Date",
      travellers: "Travellers",
      phone: "Your Phone / WhatsApp",
      submit: "Get Instant Quote",
      placeholderPhone: "+91 98XXX XXXXX",
    },
    sections: {
      packagesEyebrow: "Curated Journeys",
      packagesTitle: "Signature Tour Packages",
      packagesSubtitle:
        "Transparent pricing, vetted heritage stays, and experienced local chauffeurs across Tamil Nadu and God's Own Country.",
      attractionsEyebrow: "Cape Comorin Highlights",
      attractionsTitle: "Top Attractions in Kanyakumari",
      attractionsSubtitle:
        "From the sacred Triveni Sangam dawn to 17th-century teakwood palaces and cascading Western Ghats falls.",
      whyEyebrow: "The Kanya & SA Standard",
      whyTitle: "Why Travellers Trust Us",
      whySubtitle:
        "Built in Kanyakumari with hospitality at heart — reliable pickup, clean cabins, and zero hidden charges.",
      fleetEyebrow: "Comfort On Every Mile",
      fleetTitle: "Our Chauffeur-Driven Fleet",
      fleetSubtitle:
        "Well-maintained sedans, Innova Crystas, Tempo Travellers, and luxury mini buses for every group size.",
      howEyebrow: "Effortless Booking",
      howTitle: "How It Works in 3 Steps",
      testimonialsEyebrow: "Guest Stories",
      testimonialsTitle: "Loved by 18,500+ Travellers",
      galleryEyebrow: "Visual Postcards",
      galleryTitle: "Moments Along the Coast & Hills",
      faqEyebrow: "Good To Know",
      faqTitle: "Frequently Asked Questions",
      ctaBannerTitle: "Ready to Watch the Sunrise Where Three Seas Meet?",
      ctaBannerSubtitle:
        "Message our Kanyakumari travel desk directly on WhatsApp for a custom itinerary and vehicle quote within 10 minutes.",
    },
    common: {
      startingFrom: "Starting from",
      perPerson: "per person",
      bookNow: "Book Now",
      viewDetails: "View Itinerary",
      viewAllPackages: "Explore All Packages",
      viewAllFleet: "View Full Fleet & Estimator",
      enquireWhatsapp: "Enquire on WhatsApp",
      all: "All",
    },
    footer: {
      tagline:
        "Crafting soulful journeys across Kanyakumari, Tamil Nadu temples, and Kerala's misty hills & backwaters since 2012.",
      quickLinks: "Explore",
      popularPackages: "Popular Tours",
      contactInfo: "Kanyakumari Desk",
      rights: "All rights reserved.",
    },
  },
  ta: {
    nav: {
      home: "முகப்பு",
      packages: "சுற்றுலா தொகுப்புகள்",
      vehicles: "வாகன வாடகை",
      destinations: "சுற்றுலா இடங்கள்",
      gallery: "புகைப்படங்கள்",
      about: "எங்களைப் பற்றி",
      contact: "தொடர்பு கொள்ள",
      bookNow: "இப்போதே முன்பதிவு",
      whatsapp: "வாட்ஸ்அப்",
      callUs: "அழைக்கவும்",
    },
    hero: {
      eyebrow: "2012 முதல் கன்னியாகுமரியின் நம்பகமான பயணத் துணை",
      headline: "கன்னியாகுமரி & தென்னிந்தியாவை ரசியுங்கள்",
      subheadline:
        "முக்கடலும் சங்கமிக்கும் பொன்னிற சூரிய உதயம். குடும்பங்கள், பக்தர்கள் மற்றும் பயணிகளுக்கான பிரத்யேக தமிழ்நாடு & கேரளா சுற்றுலா தொகுப்புகள் மற்றும் ஏசி கார் வாடகை சேவைகள்.",
      ctaPrimary: "பயணத்தைத் திட்டமிடுங்கள்",
      ctaSecondary: "வாட்ஸ்அப் செய்யவும்",
      trendingLabel: "பிரபலமான பயணம்",
      trendingTrip: "3 நாட்கள்: கன்னியாகுமரி • ராமேஸ்வரம் • மதுரை ஆன்மீக சுற்றுலா",
    },
    quickEnquiry: {
      title: "உடனடி வாட்ஸ்அப் கட்டண விபரம்",
      destination: "செல்ல வேண்டிய இடம்",
      date: "பயணத் தேதி",
      travellers: "பயணிகள் எண்ணிக்கை",
      phone: "தொலைபேசி / வாட்ஸ்அப் எண்",
      submit: "உடனே விபரம் பெறவும்",
      placeholderPhone: "+91 98XXX XXXXX",
    },
    sections: {
      packagesEyebrow: "சிறப்புத் தொகுப்புகள்",
      packagesTitle: "பிரபலமான சுற்றுலா தொகுப்புகள்",
      packagesSubtitle:
        "வெளிப்படையான கட்டணம், அனுபவம் வாய்ந்த ஓட்டுநர்கள் மற்றும் தமிழ்நாடு, கேரளா முழுவதற்கும் பாதுகாப்பான பயண ஏற்பாடுகள்.",
      attractionsEyebrow: "கன்னியாகுமரி சிறப்புகள்",
      attractionsTitle: "கன்னியாகுமரியின் முக்கிய இடங்கள்",
      attractionsSubtitle:
        "திரிவேணி சங்கமம் சூரிய உதயம் முதல் பத்மநாபபுரம் அரண்மனை மற்றும் திற்பரப்பு அருவி வரை.",
      whyEyebrow: "எங்கள் தனித்துவம்",
      whyTitle: "பயணிகள் எங்களைத் தேர்ந்தெடுக்கும் காரணங்கள்",
      whySubtitle:
        "நேரந்தவறாத சேவை, சுத்தமான வாகனங்கள் மற்றும் மறைமுகக் கட்டணங்கள் இல்லாத நம்பகமான பயணம்.",
      fleetEyebrow: "சொகுசு வாகனங்கள்",
      fleetTitle: "எங்கள் வாகனத் தொகுப்பு",
      fleetSubtitle:
        "சிறு குடும்பங்கள் முதல் பெரிய குழுக்கள் வரை செடான், இன்னோவா கிரிஸ்டா, டெம்போ டிராவலர் மற்றும் மினி பஸ்கள்.",
      howEyebrow: "எளிய முன்பதிவு",
      howTitle: "3 எளிய படிகளில் பயணம்",
      testimonialsEyebrow: "பயணிகளின் கருத்துகள்",
      testimonialsTitle: "18,500+ மகிழ்ச்சியான பயணிகளின் நம்பிக்கை",
      galleryEyebrow: "பயண நினைவுகள்",
      galleryTitle: "கடல், மலை மற்றும் கோயில்களின் அழகு",
      faqEyebrow: "பொதுவான கேள்விகள்",
      faqTitle: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
      ctaBannerTitle: "முக்கடல் சங்கமத்தில் சூரிய உதயத்தைக் காணத் தயாரா?",
      ctaBannerSubtitle:
        "10 நிமிடங்களில் தனிப்பயன் சுற்றுலாத் திட்டம் மற்றும் வாகனக் கட்டணத்தைப் பெற வாட்ஸ்அப்பில் தொடர்பு கொள்ளுங்கள்.",
    },
    common: {
      startingFrom: "ஆரம்ப விலை",
      perPerson: "ஒரு நபருக்கு",
      bookNow: "முன்பதிவு செய்க",
      viewDetails: "விவரம் பார்க்க",
      viewAllPackages: "அனைத்து தொகுப்புகளும்",
      viewAllFleet: "வாகன கட்டண கணிப்பான்",
      enquireWhatsapp: "வாட்ஸ்அப்பில் கேட்கவும்",
      all: "அனைத்தும்",
    },
    footer: {
      tagline:
        "2012 முதல் கன்னியாகுமரி, தமிழ்நாடு ஆலயங்கள் மற்றும் கேரள மலைவாசஸ்தலங்களுக்குப் பாதுகாப்பான சுற்றுலா சேவைகள்.",
      quickLinks: "விரைவு இணைப்புகள்",
      popularPackages: "பிரபல சுற்றுலாக்கள்",
      contactInfo: "கன்னியாகுமரி அலுவலகம்",
      rights: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    },
  },
} as const;
