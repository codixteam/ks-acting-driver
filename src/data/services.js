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
    badge: "Starting",
    duration: "Short Duration",
    iconName: "Clock",
    group: "hourly",
    description:
      "Ideal for brief local errands, doctor appointments, vehicle servicing, or shifting your car safely across town.",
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
    badge: "City Local",
    duration: "Flexible Hourly",
    iconName: "Compass",
    group: "hourly",
    description:
      "Ex: Tenkasi to Tenkasi, Pavoorchatram to Pavoorchatram — convenient local driver support for shopping, functions, and errands.",
    features: [
      "Ex: Tenkasi to Tenkasi",
      "Ex: Pavoorchatram to Pavoorchatram",
      "Flexible hourly extensions available",
    ],
  },
  {
    id: "local-trip",
    serialNo: "03",
    title: "Local Out-of-Town Trip",
    tamilTitle: "அருகிலுள்ள நகரப் பயணம்",
    badge: "Out-of-Town",
    duration: "Half / Full Session",
    iconName: "MapPin",
    group: "hourly",
    description:
      "Reliable driver service for nearby towns including Tirunelveli, Rajapalayam, and surrounding district hubs.",
    features: [
      "Up to Tirunelveli, Rajapalayam, etc.",
      "Courteous, punctual chauffeurs",
      "Round-trip comfort in your own car",
    ],
  },
  {
    id: "same-day-return",
    serialNo: "04",
    title: "Same-Day Return Trip",
    tamilTitle: "அன்றே திரும்பும் வெளியூர் பயணம்",
    badge: "Same-Day Return",
    duration: "Outstation Return",
    iconName: "RotateCcw",
    group: "intercity",
    description:
      "Outstation same-day return journeys including Madurai, Thiruvananthapuram, Nagercoil, Thoothukudi, and more.",
    features: [
      "Madurai, Thiruvananthapuram & Nagercoil",
      "Thoothukudi & nearby districts",
      "Comfortable same-day return travel",
    ],
  },
  {
    id: "outstation-trip",
    serialNo: "05",
    title: "Outstation Trip",
    tamilTitle: "வெளியூர் பயணம் (தங்கும் வசதி)",
    badge: "With Stay",
    duration: "Day & Multi-Day",
    iconName: "Navigation",
    group: "intercity",
    featured: true,
    description:
      "Relax in your own car during overnight or multi-day highway tours, temple circuits, business visits, and vacations.",
    features: [
      "Overnight & multi-day stay tours",
      "Experienced in highway & night driving",
      "Safe daily driving limit",
    ],
  },
  {
    id: "one-way-drop",
    serialNo: "06",
    title: "One-Way Drop",
    tamilTitle: "ஒரு வழி பயணம்",
    badge: "Direct Drop",
    duration: "Point-to-Point",
    iconName: "Milestone",
    group: "intercity",
    description:
      "Heading to a railway junction, airport, or hospital without driving back? We safely deliver you and your car.",
    features: [
      "Direct airport & railway transfers",
      "Tenkasi to Tirunelveli & Madurai",
      "Custom quotes for other destinations",
    ],
  },
];
