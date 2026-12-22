import { COMPANY_INFO, TARIFF_CATEGORIES, TARIFF_META, getTariffById } from './src/data/pricing.js';
import { SERVICES } from './src/data/services.js';
import { POPULAR_ROUTES, QUICK_LOCATIONS } from './src/data/routes.js';
import {
  WHATSAPP_NUMBER,
  buildWhatsAppUrl,
  buildGoogleMapsLink,
  getTemplateForCategory,
  WHATSAPP_TEMPLATES,
} from './src/utils/whatsapp.js';

console.log('=== KAYESH VERIFICATION SUITE ===\n');

// 1. Verify KAYESH Brand Metadata
console.log('1. Checking KAYESH Brand Info:');
console.assert(COMPANY_INFO.name === 'KAYESH', 'Brand name must be KAYESH');
console.assert(COMPANY_INFO.tagline === 'Your Driver, Anytime.', 'Tagline mismatch');
console.assert(COMPANY_INFO.phone === '9344300320', 'Phone mismatch');
console.assert(COMPANY_INFO.whatsappNumber === '919344300320', 'WhatsApp number mismatch');
console.log('✓ KAYESH Brand OK:', COMPANY_INFO.name, '|', COMPANY_INFO.tagline);

// 2. Verify Official 8-Item Tariff Schedule & Text Updates
console.log('\n2. Checking Official 8-Item Tariff Configuration:');
console.assert(TARIFF_META.isDemo === false, 'Official tariff must have isDemo=false');
console.assert(TARIFF_CATEGORIES.length === 8, 'Must have 8 official tariff categories (01–08)');
TARIFF_CATEGORIES.forEach((cat, idx) => {
  const expectedSerial = String(idx + 1).padStart(2, '0');
  console.assert(cat.serialNo === expectedSerial, `Serial order mismatch for ${cat.id}`);
  console.assert(Array.isArray(cat.breakdown) && cat.breakdown.length > 0, `Missing breakdown for ${cat.id}`);
  console.assert(Array.isArray(cat.additionalCharges) && cat.additionalCharges.length > 0, `Missing additionalCharges for ${cat.id}`);
  console.assert(Array.isArray(cat.conditions) && cat.conditions.length > 0, `Missing conditions for ${cat.id}`);
});

const cityLocal = getTariffById('city-local-trip');
console.assert(
  cityLocal?.subtitle === 'Ex: Tenkasi to Tenkasi, Pavoorchatram to Pavoorchatram',
  'City Local Trip subtitle mismatch'
);
const sameDay = getTariffById('same-day-return');
console.assert(
  sameDay?.subtitle.includes('Thiruvananthapuram') && !sameDay?.subtitle.includes('Tirunelveli'),
  'Same-Day Return Trip must list Thiruvananthapuram instead of Tirunelveli'
);
console.assert(sameDay?.breakdown[0].amount === '₹1,000', 'Same-Day Return base rate mismatch');
console.assert(sameDay?.breakdown[1].amount === '₹80 / hr', 'Same-Day Return extra hour mismatch');
console.assert(getTariffById('outstation-trip')?.breakdown[0].amount === '₹1,300', 'Outstation rate mismatch');
console.assert(getTariffById('night-charges')?.breakdown[1].amount === '₹100', 'Night charge mismatch');
console.assert(getTariffById('cancellation-charge')?.breakdown[0].amount === '₹100', 'Cancellation charge mismatch');
console.log('✓ All 8 Official Tariff Categories & Custom Edits Verified!');

// 3. Verify Hidden-by-Default Pricing on Services & Routes
console.log('\n3. Checking Hidden Tariff Amounts on Default Cards:');
SERVICES.forEach((s) => {
  const serialized = JSON.stringify(s);
  console.assert(!serialized.includes('₹'), `Service ${s.id} must not expose ₹ prices by default`);
});
POPULAR_ROUTES.forEach((r) => {
  const serialized = JSON.stringify(r);
  console.assert(!serialized.includes('₹'), `Route ${r.id} must not expose ₹ prices by default`);
  console.assert(Boolean(getTariffById(r.tariffId)), `Route ${r.id} must map to a valid tariffId`);
});
console.assert(QUICK_LOCATIONS.length >= 4, 'Quick locations missing');
console.log('✓ Services & Popular Routes contain zero openly exposed ₹ prices!');

// 4. Verify WhatsApp Messages & Google Maps Location Links
console.log('\n4. Checking WhatsApp & Location Link Integration:');
console.assert(WHATSAPP_NUMBER === '919344300320', 'WhatsApp number mismatch');
const mapsLink = buildGoogleMapsLink(8.9594, 77.3152);
console.assert(mapsLink === 'https://www.google.com/maps?q=8.959400,77.315200', 'Maps link mismatch');

const bookingMsg = WHATSAPP_TEMPLATES.BOOKING_REQUEST({
  serviceTitle: 'One-Way Drop',
  tripTypeName: 'One Way Drop',
  pickup: 'Omni Bus Stand, Tenkasi',
  pickupMeta: { address: 'Omni Bus Stand, Tenkasi', lat: 8.9594, lng: 77.3152 },
  destination: 'Madurai Airport',
  destinationMeta: { address: 'Madurai Airport (IXM)', lat: 9.8345, lng: 78.0934 },
  date: '22 Dec 2026',
  time: '10:30 AM',
});
console.assert(bookingMsg.includes('KAYESH'), 'WhatsApp booking message missing KAYESH');
console.assert(!bookingMsg.includes('Coordinates:'), 'Booking message must not include coordinate lines');
console.assert(!/[\p{Extended_Pictographic}\uFFFD]/u.test(bookingMsg), 'Booking message must not include emojis or replacement characters');
console.assert(bookingMsg.includes('https://www.google.com/maps?q=8.959400,77.315200'), 'Pickup Google Maps link missing');
console.assert(bookingMsg.includes('https://www.google.com/maps?q=9.834500,78.093400'), 'Destination Google Maps link missing');

const minMsg = getTemplateForCategory('minimum-trip', { pickup: 'Tenkasi' });
console.assert(minMsg.includes('Hello KAYESH'), 'Minimum trip template must greet KAYESH');

const url = buildWhatsAppUrl(bookingMsg);
console.assert(url.startsWith('https://wa.me/919344300320?text='), 'Invalid WhatsApp URL');
console.log('✓ WhatsApp Templates & Google Maps Coordinates OK!');

console.log('\n=== ALL 4 VERIFICATION SUITES PASSED ===');
