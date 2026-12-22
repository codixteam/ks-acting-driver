/**
 * KAYESH Services Configuration
 * Intentionally contains NO openly displayed tariff prices.
 * Pricing details are loaded dynamically from src/data/tariffConfig.js
 * only when a customer clicks "View Tariff".
 */

export const SERVICES = [
  {
    id: "minimum-trip",
    serialNo: "01",
    title: "Minimum Trip",
    tamilTitle: "குறைந்தபட்ச பயணம்",
    badge: "Quick Booking",
    duration: "Short Duration",
    iconName: "Clock",
    group: "hourly",
    description:
      "Ideal for brief city errands, doctor appointments, vehicle servicing, or shifting your car safely across town.",
    features: [
      "Prompt driver dispatch in Tenkasi",
      "Manual & automatic car expertise",
      "Verified, experienced local chauffeur",
    ],
  },
  {
    id: "city-local-trip",
    serialNo: "02",
    title: "City Local Trip",
    tamilTitle: "நகர உள்ளூர் பயணம்",
    badge: "Within City",
    duration: "Flexible Hourly",
    iconName: "Compass",
    group: "hourly",
    description:
      "Dedicated chauffeur support for shopping runs, wedding functions, temple visits, and daily errands within Tenkasi limits.",
    features: [
      "Multiple stops inside city limits",
      "Flexible hourly duration options",
      "Transparent breakdown on request",
    ],
  },
  {
    id: "local-trip",
    serialNo: "03",
    title: "Local Trip",
    tamilTitle: "அருகிலுள்ள நகரப் பயணம்",
    badge: "Regional Hubs",
    duration: "Half / Full Session",
    iconName: "MapPin",
    group: "hourly",
    description:
      "Reliable driver service connecting Tenkasi with nearby towns including Tirunelveli, Rajapalayam, Sankarankovil, and Surandai.",
    features: [
      "District & neighbouring town routes",
      "Courteous, punctual chauffeurs",
      "Round-trip comfort in your own car",
    ],
  },
  {
    id: "outstation-trip",
    serialNo: "04",
    title: "Outstation Trip",
    tamilTitle: "வெளியூர் பயணம்",
    badge: "Flagship Service",
    duration: "Day & Multi-Day",
    iconName: "Navigation",
    group: "intercity",
    featured: true,
    description:
      "Relax in your own car during long highway journeys. Skilled chauffeurs handle family tours, temple circuits, business visits, and hill station trips.",
    features: [
      "Safety-capped daily driving hours",
      "Experienced in highway & night driving",
      "Multi-day tour scheduling available",
    ],
  },
  {
    id: "one-way-drop",
    serialNo: "05",
    title: "One-Way Drop",
    tamilTitle: "ஒரு வழி பயணம்",
    badge: "Station & Airport",
    duration: "Direct Drop",
    iconName: "Milestone",
    group: "intercity",
    description:
      "Heading to a railway junction, airport, or hospital without driving back? A KAYESH driver safely delivers you and your vehicle to your destination.",
    features: [
      "Direct airport & railway transfers",
      "Safe vehicle handover on arrival",
      "Custom destination quotes via WhatsApp",
    ],
  },
];
