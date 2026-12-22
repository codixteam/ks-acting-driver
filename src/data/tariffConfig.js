/**
 * KAYESH — Official Central Tariff Configuration
 * ------------------------------------------------------------
 * Authoritative tariff schedule (Serial 01–08):
 * - Serial 02 (City Local Trip): Ex: Tenkasi to Tenkasi, Pavoorchatram to Pavoorchatram
 * - Serial 04 (Same-Day Return Trip): Madurai, Thiruvananthapuram, Nagercoil, Thoothukudi, etc.
 *
 * Prices are intentionally hidden across default cards and revealed
 * only inside the View Tariff popup container.
 */

export const TARIFF_META = {
  isDemo: false,
  label: "Official Tariff",
  disclaimer:
    "Driver service charges only. Fuel, road tolls, parking, and applicable night/return fares are extra. Final fare is confirmed via WhatsApp before dispatch.",
  lastUpdated: "Official Schedule",
};

export const TARIFF_CATEGORIES = [
  {
    id: "minimum-trip",
    serialNo: "01",
    title: "Minimum Trip",
    subtitle: "Starting",
    tamilTitle: "குறைந்தபட்ச பயணம்",
    badge: "Starting",
    description:
      "Ideal for brief local errands, medical appointments, vehicle servicing, or quick car shifting.",
    breakdown: [
      { slNo: "1", item: "Up to 2 Hours", amount: "₹300", note: "Minimum starting fare" },
    ],
    additionalCharges: [
      { label: "Night charges (10 PM – 6 AM)", value: "₹50 – ₹100 extra" },
      { label: "Cancellation (after confirmation)", value: "₹100 (if en route / arrived)" },
      { label: "Fuel, tolls & parking", value: "Borne by customer" },
    ],
    conditions: [
      "Minimum booking duration is 2 hours.",
      "Driver assignment is subject to availability.",
      "Night charges apply in addition to trip fare between 10:00 PM and 6:00 AM.",
    ],
  },
  {
    id: "city-local-trip",
    serialNo: "02",
    title: "City Local Trip",
    subtitle: "Ex: Tenkasi to Tenkasi, Pavoorchatram to Pavoorchatram",
    tamilTitle: "நகர உள்ளூர் பயணம்",
    badge: "City Local",
    description:
      "Ex: Tenkasi to Tenkasi, Pavoorchatram to Pavoorchatram — local shopping, functions, and office commutes.",
    breakdown: [
      { slNo: "1", item: "Up to 2 Hours", amount: "₹300", note: "Ex: Tenkasi to Tenkasi, Pavoorchatram to Pavoorchatram" },
      { slNo: "2", item: "Every Extra Hour", amount: "₹60 / hr", note: "Beyond 2 hours" },
    ],
    additionalCharges: [
      { label: "Night charges (10 PM – 6 AM)", value: "₹50 – ₹100 extra" },
      { label: "Cancellation (after confirmation)", value: "₹100 (if en route / arrived)" },
      { label: "Fuel, tolls & parking", value: "Borne by customer" },
    ],
    conditions: [
      "Ex: Tenkasi to Tenkasi, Pavoorchatram to Pavoorchatram.",
      "Duration is calculated from driver arrival to release time.",
      "Every extra hour beyond 2 hours is billed at ₹60.",
    ],
  },
  {
    id: "local-trip",
    serialNo: "03",
    title: "Local Out-of-Town Trip",
    subtitle: "Up to Tirunelveli, Rajapalayam, etc.",
    tamilTitle: "அருகிலுள்ள நகரப் பயணம்",
    badge: "Out-of-Town",
    description:
      "Up to Tirunelveli, Rajapalayam, etc. — convenient hourly driver service for nearby town visits.",
    breakdown: [
      { slNo: "1", item: "2 Hours", amount: "₹300", note: "Base slot" },
      { slNo: "2", item: "3 Hours", amount: "₹400", note: "Short visit" },
      { slNo: "3", item: "4 Hours", amount: "₹500", note: "Half-day local trip" },
      { slNo: "4", item: "Every Extra Hour", amount: "₹60 / hr", note: "Beyond 4 hours" },
    ],
    additionalCharges: [
      { label: "Night charges (10 PM – 6 AM)", value: "₹50 – ₹100 extra" },
      { label: "Cancellation (after confirmation)", value: "₹100 (if en route / arrived)" },
      { label: "Fuel, tolls & parking", value: "Borne by customer" },
    ],
    conditions: [
      "Applies to nearby destinations up to Tirunelveli, Rajapalayam, etc.",
      "Every extra hour beyond 4 hours is billed at ₹60.",
      "Night charges apply between 10:00 PM and 6:00 AM.",
    ],
  },
  {
    id: "same-day-return",
    serialNo: "04",
    title: "Same-Day Return Trip",
    subtitle: "Madurai, Thiruvananthapuram, Nagercoil, Thoothukudi, etc.",
    tamilTitle: "அன்றே திரும்பும் வெளியூர் பயணம்",
    badge: "Outstation",
    description:
      "Outstation same-day return trips (Madurai, Thiruvananthapuram, Nagercoil, Thoothukudi, etc.).",
    breakdown: [
      { slNo: "1", item: "Up to 10 Hours", amount: "₹1,000", note: "Madurai, Thiruvananthapuram, Nagercoil, Thoothukudi, etc." },
      { slNo: "2", item: "Every Extra Hour", amount: "₹80 / hr", note: "Beyond 10 hours" },
    ],
    additionalCharges: [
      { label: "Night charges (10 PM – 6 AM)", value: "₹50 – ₹100 extra" },
      { label: "Cancellation (after confirmation)", value: "₹100 (if en route / arrived)" },
      { label: "Fuel, tolls & parking", value: "Borne by customer" },
    ],
    conditions: [
      "For outstation same-day return trips such as Madurai, Thiruvananthapuram, Nagercoil, Thoothukudi, etc.",
      "Every extra hour beyond 10 hours is billed at ₹80.",
      "Driver food is recommended to be provided during full-day trips.",
    ],
  },
  {
    id: "outstation-trip",
    serialNo: "05",
    title: "Outstation Trip",
    subtitle: "With Stay",
    tamilTitle: "வெளியூர் பயணம் (தங்கும் வசதி)",
    badge: "With Stay",
    featured: true,
    description:
      "Multi-day or overnight outstation driver service with stay for family vacations, tours, and business trips.",
    breakdown: [
      { slNo: "1", item: "1 Day (1 Day & 1 Night)", amount: "₹1,300", note: "Includes up to 12 hours of driving" },
      { slNo: "2", item: "Extra Driving Hours", amount: "Charged Extra", note: "Beyond 12 hours per day" },
    ],
    additionalCharges: [
      { label: "Driver food & accommodation", value: "Borne by customer" },
      { label: "Night charges (10 PM – 6 AM)", value: "₹50 – ₹100 extra" },
      { label: "Fuel, tolls & permits", value: "Borne by customer" },
    ],
    conditions: [
      "Includes up to 12 hours of driving per day (1 Day & 1 Night).",
      "Extra driving hours beyond 12 hours are charged additionally.",
      "Driver food & accommodation must be borne by the customer.",
    ],
  },
  {
    id: "one-way-drop",
    serialNo: "06",
    title: "One-Way Drop",
    subtitle: "Rates vary by destination",
    tamilTitle: "ஒரு வழி பயணம்",
    badge: "One-Way",
    description:
      "Direct point-to-point drops to railway junctions, airports, hospitals, or intercity destinations.",
    breakdown: [
      { slNo: "1", item: "Tenkasi to Tirunelveli", amount: "₹500", note: "Direct one-way drop" },
      { slNo: "2", item: "Tenkasi to Madurai", amount: "₹1,000", note: "Direct one-way drop" },
      { slNo: "3", item: "Other Destinations", amount: "On Request", note: "Rates vary by destination" },
    ],
    additionalCharges: [
      { label: "Driver return bus / train fare", value: "Extra (actual fare)" },
      { label: "Night charges (10 PM – 6 AM)", value: "₹50 – ₹100 extra" },
      { label: "Fuel, tolls & parking", value: "Borne by customer" },
    ],
    conditions: [
      "Rates vary by final drop destination.",
      "Driver return bus/train fare is extra for all one-way drops.",
      "Night charges apply in addition to the drop fare between 10:00 PM and 6:00 AM.",
    ],
  },
  {
    id: "night-charges",
    serialNo: "07",
    title: "Night Charges",
    subtitle: "Applicable in addition to trip fare",
    tamilTitle: "இரவு நேர கட்டணம்",
    badge: "Addon",
    description:
      "Additional charges applicable for late-night and early-morning trips between 10:00 PM and 6:00 AM.",
    breakdown: [
      { slNo: "1", item: "10:00 PM – 11:00 PM", amount: "₹50", note: "Late evening slot" },
      { slNo: "2", item: "11:00 PM – 5:00 AM", amount: "₹100", note: "Overnight slot" },
      { slNo: "3", item: "5:00 AM – 6:00 AM", amount: "₹50", note: "Early morning slot" },
    ],
    additionalCharges: [
      { label: "Applies to", value: "All trip categories" },
    ],
    conditions: [
      "Applicable in addition to the regular trip fare.",
      "Charged based on the active duty time window.",
    ],
  },
  {
    id: "cancellation-charge",
    serialNo: "08",
    title: "Cancellation Charge",
    subtitle: "After booking confirmation",
    tamilTitle: "ரத்து கட்டணம்",
    badge: "Policy",
    description:
      "Nominal cancellation policy applied only once a confirmed driver is en route or has arrived nearby.",
    breakdown: [
      { slNo: "1", item: "Cancellation Fee", amount: "₹100", note: "Applicable after confirmation if driver is en route or nearby" },
    ],
    additionalCharges: [
      { label: "Cancellation before dispatch", value: "No charge" },
    ],
    conditions: [
      "Applicable only if cancelled after booking confirmation once the driver is en route or has arrived nearby.",
      "Please inform dispatch early via WhatsApp or phone for any schedule changes.",
    ],
  },
];

export function getTariffById(id) {
  return TARIFF_CATEGORIES.find((item) => item.id === id) || null;
}
