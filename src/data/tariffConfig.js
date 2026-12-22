/**
 * KAYESH — Central Tariff Configuration File
 * ------------------------------------------------------------
 * NOTE: The figures below are clearly labelled DEMO TARIFF DATA
 * for display and workflow verification until the final official
 * tariff sheet is provided.
 *
 * To update production pricing later, replace values in this
 * single file only — all View Tariff panels and bottom sheets
 * read directly from TARIFF_CONFIG.
 */

export const TARIFF_META = {
  isDemo: true,
  label: "Demo Tariff Data",
  disclaimer:
    "Sample demo rates shown for illustration until the final official tariff sheet is confirmed. Final fare is confirmed via WhatsApp before dispatch.",
  lastUpdated: "Demo Edition",
};

export const TARIFF_CATEGORIES = [
  {
    id: "minimum-trip",
    serialNo: "01",
    title: "Minimum Trip",
    tamilTitle: "குறைந்தபட்ச பயணம்",
    badge: "Short Errands",
    description:
      "Designed for brief local errands, medical appointments, vehicle servicing, or quick point-to-point car shifting within town.",
    summaryPoints: [
      "Prompt chauffeur dispatch in Tenkasi",
      "Manual & automatic car expertise",
      "Ideal for short, single-slot visits",
    ],
    breakdown: [
      { slNo: "1", item: "Minimum Base Slot (Up to 2 Hours)", amount: "₹300", note: "Demo rate — flat base slot" },
      { slNo: "2", item: "Each Additional Hour", amount: "₹60 / hr", note: "Demo rate — prorated after 2 hours" },
      { slNo: "3", item: "Grace Waiting Window", amount: "15 mins", note: "Included before next hour begins" },
    ],
    additionalCharges: [
      { label: "Late-night duty (10 PM – 5 AM)", value: "₹150 extra (demo)" },
      { label: "Fuel, tolls & parking", value: "Borne by vehicle owner" },
    ],
    conditions: [
      "Minimum booking period is 2 hours from driver arrival.",
      "Driver assignment is subject to real-time availability.",
      "Demo pricing shown; confirm exact fare on WhatsApp before the trip.",
    ],
  },
  {
    id: "city-local-trip",
    serialNo: "02",
    title: "City Local Trip",
    tamilTitle: "நகர உள்ளூர் பயணம்",
    badge: "Within City Limits",
    description:
      "Dedicated chauffeur service for shopping runs, family functions, office commutes, and temple visits inside Tenkasi municipal limits.",
    summaryPoints: [
      "Flexible hourly duration slabs",
      "Multiple stops within city limits",
      "Zero peak-hour surge multipliers",
    ],
    breakdown: [
      { slNo: "1", item: "2 Hours Package", amount: "₹300", note: "Demo rate — within Tenkasi limits" },
      { slNo: "2", item: "3 Hours Package", amount: "₹350", note: "Demo rate — extended errands" },
      { slNo: "3", item: "4 Hours Package", amount: "₹400", note: "Demo rate — half-day city use" },
      { slNo: "4", item: "Every Additional Hour", amount: "₹60 / hr", note: "Demo rate — beyond 4 hours" },
    ],
    additionalCharges: [
      { label: "Night allowance (10 PM – 5 AM)", value: "₹150 extra (demo)" },
      { label: "Fuel, tolls & parking", value: "Borne by vehicle owner" },
    ],
    conditions: [
      "Valid strictly for travel inside Tenkasi municipal limits.",
      "Trip duration is calculated from pickup arrival to final release.",
      "Demo pricing shown; final bill is confirmed directly with KAYESH.",
    ],
  },
  {
    id: "local-trip",
    serialNo: "03",
    title: "Local Trip",
    tamilTitle: "அருகிலுள்ள நகரப் பயணம்",
    badge: "Nearby Towns",
    description:
      "Comfortable driver service connecting Tenkasi with surrounding hub towns including Tirunelveli, Rajapalayam, and Sankarankovil.",
    summaryPoints: [
      "Regional town-to-town coverage",
      "Round-trip convenience in your own car",
      "Experienced with district corridors",
    ],
    breakdown: [
      { slNo: "1", item: "2 Hours Package", amount: "₹300", note: "Demo rate — quick regional run" },
      { slNo: "2", item: "3 Hours Package", amount: "₹400", note: "Demo rate — short visit" },
      { slNo: "3", item: "4 Hours Package", amount: "₹500", note: "Demo rate — standard regional trip" },
      { slNo: "4", item: "Every Additional Hour", amount: "₹60 / hr", note: "Demo rate — beyond 4 hours" },
    ],
    additionalCharges: [
      { label: "Out-of-radius waiting / detour", value: "As quoted on WhatsApp" },
      { label: "Night duty (10 PM – 5 AM)", value: "₹200 extra (demo)" },
      { label: "Fuel, tolls & parking", value: "Borne by vehicle owner" },
    ],
    conditions: [
      "Applies to nearby towns around Tenkasi district corridor.",
      "For extended stays exceeding 12 hours, outstation terms apply.",
      "Demo pricing shown; confirm route availability via WhatsApp.",
    ],
  },
  {
    id: "outstation-trip",
    serialNo: "04",
    title: "Outstation Trip",
    tamilTitle: "வெளியூர் பயணம்",
    badge: "Full-Day & Multi-Day",
    featured: true,
    description:
      "Relax in the comfort of your own car during family vacations, pilgrimage circuits, business travel, and interstate highway tours.",
    summaryPoints: [
      "Highway, night & ghat-road specialists",
      "Structured day-wise driving schedule",
      "Suitable for single or multi-day tours",
    ],
    breakdown: [
      { slNo: "1", item: "1 Day / 1 Night Base Duty", amount: "₹1,300 / day", note: "Demo rate — up to 12 hrs driving" },
      { slNo: "2", item: "Extra Driving Beyond 12 Hours", amount: "₹100 / hr", note: "Demo rate — safety-capped overtime" },
      { slNo: "3", item: "Multi-Day Tour Allowance", amount: "₹1,300 / day", note: "Demo rate — billed per calendar day" },
    ],
    additionalCharges: [
      { label: "Driver food & accommodation", value: "Provided or borne by client" },
      { label: "Interstate permits, tolls & parking", value: "Borne by vehicle owner" },
      { label: "Return travel (if trip ends outstation)", value: "Actual bus/train fare extra" },
    ],
    conditions: [
      "Maximum 12 hours of driving per day for passenger safety.",
      "Vehicle fuel, road tolls, and interstate taxes are owner-borne.",
      "Demo pricing shown; final outstation package confirmed on WhatsApp.",
    ],
  },
  {
    id: "one-way-drop",
    serialNo: "05",
    title: "One-Way Drop",
    tamilTitle: "ஒரு வழி பயணம்",
    badge: "Station & Airport",
    description:
      "Point-to-point drop service to railway junctions, airports, hospitals, or intercity destinations without driving back yourself.",
    summaryPoints: [
      "Direct airport & railway transfers",
      "Safe vehicle handover at destination",
      "Custom quotes for any city corridor",
    ],
    breakdown: [
      { slNo: "1", item: "Tenkasi → Tirunelveli (One Way)", amount: "₹500", note: "Demo rate — direct drop" },
      { slNo: "2", item: "Tenkasi → Madurai (One Way)", amount: "₹1,000", note: "Demo rate — airport / city drop" },
      { slNo: "3", item: "Other Destinations", amount: "On Request", note: "Calculated by distance via WhatsApp" },
    ],
    additionalCharges: [
      { label: "Driver return transportation", value: "Actual bus/train fare extra" },
      { label: "Night drop (10 PM – 5 AM)", value: "₹200 extra (demo)" },
      { label: "Fuel, tolls & airport parking", value: "Borne by vehicle owner" },
    ],
    conditions: [
      "Final fare depends on exact drop distance and highway corridor.",
      "Driver return transport charges apply for all one-way drops.",
      "Demo pricing shown; confirm destination quote on WhatsApp.",
    ],
  },
];

export function getTariffById(id) {
  return TARIFF_CATEGORIES.find((item) => item.id === id) || null;
}
