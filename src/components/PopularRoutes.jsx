import React, { useState } from 'react';
import { MapPin, ArrowRight, Clock, Navigation, ReceiptText, Droplets, Compass } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { POPULAR_ROUTES, COURTALLAM_PACKAGE } from '../data/routes';
import { getTariffById } from '../data/tariffConfig';
import { TariffBottomSheet } from './TariffSheet';
import CourtallamModal from './CourtallamModal';
import { openWhatsApp, WHATSAPP_TEMPLATES } from '../utils/whatsapp';
import MobileAutoCarousel from './MobileAutoCarousel';

export default function PopularRoutes({ onOpenBooking }) {
  const [selectedTariffId, setSelectedTariffId] = useState(null);
  const [selectedRouteLabel, setSelectedRouteLabel] = useState('');
  const [courtallamOpen, setCourtallamOpen] = useState(false);

  const selectedTariff = selectedTariffId ? getTariffById(selectedTariffId) : null;

  const handleBookCourtallam = () => {
    onOpenBooking({
      serviceId: 'local-trip',
      tripType: 'round-trip',
      pickup: 'Tenkasi',
      destination: 'Courtallam Waterfalls (Main Falls, Five Falls, Old Courtallam)',
      destinationMeta: {
        address: 'Courtallam Main Falls, Tenkasi, Tamil Nadu 627802',
        lat: COURTALLAM_PACKAGE.coords.lat,
        lng: COURTALLAM_PACKAGE.coords.lng,
        googleMapsLink: `https://www.google.com/maps?q=${COURTALLAM_PACKAGE.coords.lat.toFixed(6)},${COURTALLAM_PACKAGE.coords.lng.toFixed(6)}`,
      },
      title: 'Courtallam Falls Package',
    });
  };

  const handleViewRouteTariff = (route) => {
    setSelectedTariffId(route.tariffId);
    setSelectedRouteLabel(`${route.from} → ${route.to}`);
  };

  const handleCloseTariff = () => {
    setSelectedTariffId(null);
    setSelectedRouteLabel('');
  };

  return (
    <section
      id="routes"
      className="py-12 sm:py-16 lg:py-20 bg-[#F8FAFC] relative overflow-hidden border-b border-[#0B1628]/[0.06] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full liquid-glass text-[11px] font-bold uppercase tracking-wider text-[#0B1628]/75 mb-3">
            <Navigation className="w-3.5 h-3.5" />
            <span>Popular Corridors</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1628] tracking-display">
            Frequent Travel Routes
          </h2>

          <p className="text-sm font-semibold text-[#0B1628]/55 font-tamil mt-1.5">
            பிரபலமான பயண வழித்தடங்கள்
          </p>

          <p className="text-xs sm:text-sm text-[#0B1628]/65 mt-2.5 leading-relaxed">
            Direct corridors from Tenkasi for railway stations, airports, hospitals, and scenic tours. Tap <span className="font-bold text-[#0B1628]">View Tariff</span> to reveal official fare details.
          </p>
        </div>

        {/* Highlighted Featured Card: Courtallam Falls Guided Package */}
        <div className="mb-7 sm:mb-9 rounded-[28px] overflow-hidden bg-[#0B1628] text-[#F8FAFC] shadow-[0_24px_60px_-18px_rgba(11,22,40,0.4)] ring-1 ring-[#10B981]/35 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative min-h-[190px] sm:min-h-[220px] overflow-hidden bg-[#0B1628]">
            <img
              src={COURTALLAM_PACKAGE.image}
              alt="Courtallam Waterfalls Package"
              className="w-full h-full object-cover object-center opacity-85"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0B1628]/85 via-[#0B1628]/25 to-transparent" />
            <div className="absolute top-3.5 left-3.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981] text-[#0B1628] text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                <Droplets className="w-3 h-3" />
                <span>{COURTALLAM_PACKAGE.badge}</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-[#10B981] mb-1.5">
                <span className="inline-flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5" />
                  Driver-Guided Tour
                </span>
                <span className="text-[#F8FAFC]/30">•</span>
                <span className="text-[#F8FAFC]/65">{COURTALLAM_PACKAGE.approxDuration}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold tracking-display">
                {COURTALLAM_PACKAGE.title}
              </h3>
              <p className="text-xs font-semibold text-[#F8FAFC]/60 font-tamil mt-0.5">
                {COURTALLAM_PACKAGE.tamilTitle}
              </p>

              <p className="text-xs sm:text-sm text-[#F8FAFC]/75 leading-relaxed mt-2.5">
                Local KAYESH drivers guide you smoothly to <strong className="text-[#F8FAFC]">Main Falls</strong>, <strong className="text-[#F8FAFC]">Five Falls</strong>, <strong className="text-[#F8FAFC]">Old Courtallam</strong>, Tiger Falls, Small Falls &amp; nearby temples — waiting while you enjoy.
              </p>

              <div className="flex flex-wrap gap-1.5 mt-3.5">
                {['Main Falls', 'Five Falls', 'Old Courtallam', 'Tiger Falls', 'Small Falls'].map((spot) => (
                  <span
                    key={spot}
                    className="px-2.5 py-1 rounded-full bg-[#F8FAFC]/10 border border-[#F8FAFC]/15 text-[11px] font-medium text-[#F8FAFC]/90"
                  >
                    {spot}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setCourtallamOpen(true)}
                className="btn-press tariff-shine h-11 px-5 rounded-full bg-[#F8FAFC] hover:bg-white text-[#0B1628] text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5"
              >
                <Compass className="w-4 h-4 text-[#10B981]" />
                <span>View Details</span>
              </button>

              <button
                type="button"
                onClick={handleBookCourtallam}
                className="btn-press btn-emerald h-11 px-5 rounded-full text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                <span>Book Package</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Routes: Horizontal Auto-Scroll on Mobile, Grid on Desktop */}
        <MobileAutoCarousel
          gridClassName="md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-5"
          cardWidthClass="w-[80vw] max-w-[300px]"
          intervalMs={4200}
          ariaLabel="Popular travel routes"
        >
          {POPULAR_ROUTES.map((route) => {
            const isSelected = selectedRouteLabel === `${route.from} → ${route.to}`;
            return (
              <div
                key={route.id}
                className={`h-full rounded-[26px] overflow-hidden liquid-glass flex flex-col justify-between transition-all duration-200 group ${
                  isSelected ? 'ring-2 ring-[#10B981] shadow-glass' : 'hover:shadow-glass'
                }`}
              >
                <div>
                  {/* Image */}
                  <div className="relative h-36 sm:h-40 lg:h-44 overflow-hidden bg-[#0B1628]">
                    <img
                      src={route.image}
                      alt={`${route.from} to ${route.to}`}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1628]/90 via-[#0B1628]/30 to-transparent" />

                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider liquid-glass-dark text-[#F8FAFC]">
                        {route.badge}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3.5 right-3.5 text-[#F8FAFC]">
                      <div className="flex items-center gap-1.5 text-sm font-extrabold">
                        <span>{route.from}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                        <span>{route.to}</span>
                      </div>
                      <div className="text-[11px] font-tamil text-[#F8FAFC]/75 mt-0.5">
                        {route.tamilTo}
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-4 sm:p-5">
                    <div className="flex items-center justify-between text-xs text-[#0B1628]/65 mb-3 pb-3 border-b border-[#0B1628]/8">
                      <span className="inline-flex items-center gap-1 font-bold text-[#0B1628]">
                        <MapPin className="w-3.5 h-3.5" />
                        {route.distance}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <Clock className="w-3.5 h-3.5" />
                        {route.approxDuration}
                      </span>
                    </div>

                    <p className="text-xs text-[#0B1628]/65 leading-relaxed mb-3">
                      {route.description}
                    </p>

                    <ul className="space-y-1.5">
                      {route.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-[11px] text-[#0B1628]/75 font-medium"
                        >
                          <span className="w-1 h-1 rounded-full bg-[#0B1628]/50 shrink-0 mt-1.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Actions: Booking first, tariff kept subtle */}
                <div className="p-4 sm:p-5 pt-0 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onOpenBooking({
                          serviceId: route.tariffId,
                          destination: route.to,
                          destinationMeta: route.coords
                            ? {
                                address: `${route.to}, Tamil Nadu / Kerala`,
                                lat: route.coords.lat,
                                lng: route.coords.lng,
                                googleMapsLink: `https://www.google.com/maps?q=${route.coords.lat.toFixed(6)},${route.coords.lng.toFixed(6)}`,
                              }
                            : null,
                          tripType:
                            route.tariffId === 'one-way-drop' ? 'one-way' : 'round-trip',
                          pickup: route.from,
                          title: `${route.from} → ${route.to}`,
                        });
                      }}
                      className="btn-press btn-emerald h-10 px-2 rounded-xl text-xs flex items-center justify-center"
                    >
                      Book Route
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        openWhatsApp(WHATSAPP_TEMPLATES.ROUTE_BOOKING(route.from, route.to))
                      }
                      className="btn-press h-10 px-2 rounded-xl border border-[#10B981]/30 text-[#0B1628] text-xs font-bold flex items-center justify-center gap-1 hover:bg-[#10B981]/10"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>Chat</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleViewRouteTariff(route)}
                    className="btn-press tariff-shine w-full h-9 px-3 rounded-xl bg-[#10B981]/10 hover:bg-[#10B981]/20 border border-[#10B981]/35 text-xs font-bold text-[#10B981] flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ReceiptText className="w-3.5 h-3.5" />
                    <span>{isSelected ? 'Hide Tariff' : 'View Tariff'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </MobileAutoCarousel>
      </div>

      {/* Liquid Glass Tariff Popup Container (Modal on Desktop, Bottom Sheet on Mobile) */}
      <TariffBottomSheet
        tariff={selectedTariff}
        isOpen={Boolean(selectedTariff)}
        onClose={handleCloseTariff}
        onBookService={onOpenBooking}
      />

      {/* Courtallam Falls Guided Package Details Popup */}
      <CourtallamModal
        pkg={COURTALLAM_PACKAGE}
        isOpen={courtallamOpen}
        onClose={() => setCourtallamOpen(false)}
        onBookPackage={handleBookCourtallam}
      />
    </section>
  );
}
