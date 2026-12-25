/**
 * KAYESH — WhatsApp Integration Utilities
 * Business WhatsApp: 919344300320
 * Includes confirmed exact location details & Google Maps links.
 */

export const WHATSAPP_NUMBER = "919344300320";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function buildGoogleMapsLink(lat, lng) {
  if (typeof lat !== "number" || typeof lng !== "number" || isNaN(lat) || isNaN(lng)) {
    return "";
  }
  return `https://www.google.com/maps?q=${lat.toFixed(6)},${lng.toFixed(6)}`;
}

export function formatLocationBlock(label, value, locationMeta = null) {
  if (locationMeta && typeof locationMeta.lat === "number" && typeof locationMeta.lng === "number") {
    const addr = (locationMeta.address || value || "Selected location (see map)")
      .replace(/^(?:Current|Pinned) Location\s*\([^)]*\)$/i, "Selected location (see map)");
    const link = buildGoogleMapsLink(locationMeta.lat, locationMeta.lng);
    return `${label}: ${addr}${link ? `\nMap: ${link}` : ""}`;
  }
  return `${label}: ${value || "To be confirmed"}`;
}

export function buildWhatsAppUrl(message) {
  if (!message) return WHATSAPP_BASE_URL;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message.trim())}`;
}

export function openWhatsApp(message) {
  const url = buildWhatsAppUrl(message);
  window.open(url, "_blank", "noopener,noreferrer");
}

export const WHATSAPP_TEMPLATES = {
  MINIMUM_TRIP: (data = {}) => {
    const { pickup = "", date = "", time = "", duration = "2 Hours", pickupMeta = null } = data;
    return `Hello KAYESH,

I would like to book a Minimum Trip driver service.

${formatLocationBlock("Pickup Location", pickup, pickupMeta)}
Date: ${date || "To be confirmed"}
Pickup Time: ${time || "To be confirmed"}
Required Duration: ${duration}

Please confirm driver availability and final fare.`;
  },

  CITY_LOCAL_TRIP: (data = {}) => {
    const { pickup = "", date = "", time = "", duration = "Flexible Hourly", pickupMeta = null } = data;
    return `Hello KAYESH,

I would like to book a City Local Trip driver service.

${formatLocationBlock("Pickup Location", pickup, pickupMeta)}
Date: ${date || "To be confirmed"}
Pickup Time: ${time || "To be confirmed"}
Duration: ${duration}

Please confirm driver availability and tariff details.`;
  },

  LOCAL_TRIP: (data = {}) => {
    const { from = "Tenkasi", to = "", date = "", time = "", duration = "Flexible Hourly", pickupMeta = null, destinationMeta = null } = data;
    return `Hello KAYESH,

I would like to book a Local Trip driver service.

${formatLocationBlock("From", from, pickupMeta)}
${formatLocationBlock("To", to, destinationMeta)}
Date: ${date || "To be confirmed"}
Pickup Time: ${time || "To be confirmed"}
Duration: ${duration}

Please confirm driver availability and tariff details.`;
  },

  OUTSTATION_TRIP: (data = {}) => {
    const { pickup = "", destination = "", travelDate = "", time = "", returnDate = "", notes = "", pickupMeta = null, destinationMeta = null } = data;
    const notesLine = notes ? `\nAdditional Notes: ${notes}` : "";
    return `Hello KAYESH,

I would like to book an Outstation Trip driver service.

${formatLocationBlock("Pickup Location", pickup, pickupMeta)}
${formatLocationBlock("Destination", destination, destinationMeta)}
Travel Date: ${travelDate || "To be confirmed"}
Pickup Time: ${time || "To be confirmed"}
Return Date: ${returnDate || "To be confirmed"}${notesLine}

Please confirm driver availability and the final fare.`;
  },

  ONE_WAY_DROP: (data = {}) => {
    const { pickup = "Tenkasi", destination = "", travelDate = "", time = "", pickupMeta = null, destinationMeta = null } = data;
    return `Hello KAYESH,

I would like to book a One-Way Drop driver service.

${formatLocationBlock("Pickup Location", pickup, pickupMeta)}
${formatLocationBlock("Destination", destination, destinationMeta)}
Travel Date: ${travelDate || "To be confirmed"}
Pickup Time: ${time || "To be confirmed"}

Please confirm the final fare, including applicable return transportation charges.`;
  },

  ROUTE_BOOKING: (from, to) => {
    return `Hello KAYESH,

I would like to book an acting driver for the following route:

From: ${from}
To: ${to}

Please share driver availability and tariff details.`;
  },

  BOOKING_REQUEST: (data = {}) => {
    const {
      customerName = "",
      serviceTitle = "Acting Driver Booking",
      tripTypeName = "One Way Drop",
      pickup = "Tenkasi",
      pickupMeta = null,
      destination = "",
      destinationMeta = null,
      date = "",
      toDate = "",
      time = "",
      stops = [],
    } = data;

    const nameLine = customerName ? `Customer Name: ${customerName}\n` : "";
    const dateLine = toDate
      ? `From Date: ${date || "To be confirmed"}\nTo Date: ${toDate}`
      : `Travel Date: ${date || "To be confirmed"}`;

    const stopDetails = stops.map((stop) => stop.trim()).filter(Boolean);
    const stopsBlock = stopDetails.length > 0
      ? `\n\nAdditional Stops:\n${stopDetails.map((stop, index) => `${index + 1}. ${stop}`).join("\n")}`
      : "";

    return `NEW BOOKING REQUEST - KAYESH
Your Driver, Anytime.

Hello KAYESH! I would like to book an acting driver for the trip below.

${nameLine}Service: ${serviceTitle}
Trip Type: ${tripTypeName}

TRIP SCHEDULE
${dateLine}
Pickup Time: ${time || "To be confirmed"}

ROUTE DETAILS
${formatLocationBlock("From (Pickup)", pickup, pickupMeta)}${stopsBlock}

${formatLocationBlock("To (Destination)", destination, destinationMeta)}

Please confirm driver availability and share the total fare, including any additional charges, before confirming my booking. Thank you!`;
  },

  GENERAL_INQUIRY: () => {
    return `Hello KAYESH,

I would like to inquire about your acting driver services in Tenkasi.

Please share driver availability and tariff details.`;
  },
};

export function getTemplateForCategory(categoryId, formData = {}) {
  switch (categoryId) {
    case "minimum-trip":
    case "MINIMUM TRIP":
      return WHATSAPP_TEMPLATES.MINIMUM_TRIP(formData);
    case "city-local-trip":
    case "CITY LOCAL TRIP":
      return WHATSAPP_TEMPLATES.CITY_LOCAL_TRIP(formData);
    case "local-trip":
    case "LOCAL TRIP":
      return WHATSAPP_TEMPLATES.LOCAL_TRIP(formData);
    case "outstation-trip":
    case "OUTSTATION TRIP":
      return WHATSAPP_TEMPLATES.OUTSTATION_TRIP(formData);
    case "one-way-drop":
    case "ONE-WAY DROP":
      return WHATSAPP_TEMPLATES.ONE_WAY_DROP(formData);
    default:
      return WHATSAPP_TEMPLATES.GENERAL_INQUIRY();
  }
}
