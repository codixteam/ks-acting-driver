/**
 * KAYESH Popular Travel Corridors from Tenkasi
 * Tariff amounts are hidden by default and linked to tariffConfig.js
 * via tariffId so customers can tap "View Tariff" to inspect details.
 */

export const POPULAR_ROUTES = [
  {
    id: "tenkasi-tirunelveli",
    tariffId: "one-way-drop",
    from: "Tenkasi",
    to: "Tirunelveli",
    tamilTo: "திருநெல்வேலி",
    distance: "~55 km",
    approxDuration: "1 hr 15 mins",
    category: "station",
    badge: "Railway & District Hub",
    highlights: [
      "Tirunelveli Railway Junction",
      "Government Medical College",
      "District Collectorate & Courts",
    ],
    description:
      "Our most frequent corridor for railway transfers, hospital visits, and official district appointments.",
    image: "/images/tirunelveli.jpg",
    coords: { lat: 8.7139, lng: 77.7567 },
  },
  {
    id: "tenkasi-madurai",
    tariffId: "one-way-drop",
    from: "Tenkasi",
    to: "Madurai",
    tamilTo: "மதுரை",
    distance: "~155 km",
    approxDuration: "3 hrs 15 mins",
    category: "airport",
    badge: "Airport & Cultural Hub",
    highlights: [
      "Madurai Airport (IXM)",
      "Meenakshi Amman Temple",
      "Super Specialty Hospitals",
    ],
    description:
      "Direct NH744 highway link for flight departures, specialized healthcare visits, and family temple trips.",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
    coords: { lat: 9.9252, lng: 78.1198 },
  },
  {
    id: "tenkasi-rajapalayam",
    tariffId: "local-trip",
    from: "Tenkasi",
    to: "Rajapalayam",
    tamilTo: "ராஜபாளையம்",
    distance: "~50 km",
    approxDuration: "1 hr",
    category: "regional",
    badge: "Regional Corridor",
    highlights: [
      "Srivilliputhur Temple Route",
      "Textile & Mills Belt",
      "Western Ghats Foothills",
    ],
    description:
      "Frequent regional corridor for business visits, family travel, and scenic foothills transit.",
    image: "/images/rajapalayam.jpg",
    coords: { lat: 9.4533, lng: 77.5536 },
  },
  {
    id: "tenkasi-trivandrum",
    tariffId: "outstation-trip",
    from: "Tenkasi",
    to: "Trivandrum",
    tamilTo: "திருவனந்தபுரம்",
    distance: "~110 km",
    approxDuration: "3 hrs",
    category: "airport",
    badge: "Interstate Ghats",
    highlights: [
      "TRV International Airport",
      "Regional Cancer Centre (RCC)",
      "Padmanabhaswamy Temple",
    ],
    description:
      "Scenic Western Ghats route connecting Tenkasi to Kerala's capital for airport drops and hospital visits.",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
    coords: { lat: 8.5241, lng: 76.9366 },
  },
];

export const QUICK_LOCATIONS = [
  {
    name: "Omni Bus Stand, Tenkasi",
    address: "#6, Near Omni Bus Stand, Tenkasi, Tamil Nadu 627811",
    lat: 8.9594,
    lng: 77.3152,
  },
  {
    name: "Tenkasi Railway Station",
    address: "Tenkasi Junction Railway Station, Tenkasi, Tamil Nadu 627811",
    lat: 8.9609,
    lng: 77.3094,
  },
  {
    name: "Courtallam Main Falls",
    address: "Courtallam Main Falls, Tenkasi, Tamil Nadu 627802",
    lat: 8.9327,
    lng: 77.2699,
  },
  {
    name: "Tirunelveli Junction",
    address: "Tirunelveli Junction Railway Station, Tamil Nadu 627001",
    lat: 8.7139,
    lng: 77.7567,
  },
  {
    name: "Madurai Airport (IXM)",
    address: "Madurai International Airport, Madurai, Tamil Nadu 625022",
    lat: 9.8345,
    lng: 78.0934,
  },
  {
    name: "Rajapalayam Town",
    address: "Rajapalayam, Virudhunagar District, Tamil Nadu 626117",
    lat: 9.4533,
    lng: 77.5536,
  },
];
