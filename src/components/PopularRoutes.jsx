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
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full liquid-glass text-[11px] font-extrabold uppercase tracking-wider text-[#0B1628]/90 mb-3">
            <Navigation className="w-3.5 h-3.5" />
            <span>Popular Corridors</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1628] tracking-display">
            Frequent Travel Routes
          </h2>

          <p className="text-sm font-bold text-[#0B1628]/80 font-tamil mt-1.5">
            பிரபலமான பயண வழித்தடங்கள்
          </p>

          <p className="text-xs sm:text-sm text-[#0B1628]/80 mt-2.5 leading-relaxed">
            Direct corridors from Tenkasi for railway stations, airports, hospitals, and scenic tours. Tap <span className="font-extrabold text-[#0B1628]">View Tariff</span> to reveal official fare details.
          </p>
        </div>

        {/* Compact Highlighted Card: Courtallam Falls Guided Package */}
        <div className="mb-6 rounded-[24px] overflow-hidden bg-white text-[#0B1628] border-2 border-[#10B981] shadow-[0_0_0_4px_rgba(16,185,129,0.12),0_16px_40px_-14px_rgba(11,22,40,0.14)] grid grid-cols-1 md:grid-cols-12 max-w-5xl mx-auto">
          <div className="md:col-span-4 relative h-36 md:h-auto overflow-hidden bg-[#0B1628]">
            <img
              src={COURTALLAM_PACKAGE.image}
              alt="Courtallam Waterfalls Package"
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1628]/55 via-transparent to-transparent" />
            <div className="absolute top-3 left-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#10B981] text-[#0B1628] text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                <Droplets className="w-3 h-3" />
                <span>Featured</span>
              </span>
            </div>
          </div>

          <div className="md:col-span-8 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#10B981] mb-1">
                <Compass className="w-3.5 h-3.5" />
                <span>Driver-Guided Tour</span>
              </div>

              <h3 className="text-lg sm:text-xl font-extrabold text-[#0B1628] tracking-display leading-tight">
                {COURTALLAM_PACKAGE.title}
              </h3>

              <p className="text-xs text-[#0B1628]/80 mt-1 leading-snug line-clamp-2">
                Main Falls, Five Falls, Old Courtallam &amp; nearby falls with local driver guidance.
              </p>

              <div className="flex flex-wrap gap-1.5 mt-2.5">
                {['Main Falls', 'Five Falls', 'Old Courtallam', '+4 more'].map((spot) => (
                  <span
                    key={spot}
                    className="px-2.5 py-0.5 rounded-full bg-[#0B1628]/[0.06] border border-[#0B1628]/10 text-[10px] font-bold text-[#0B1628]/90"
                  >
                    {spot}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex sm:flex-col gap-2 shrink-0 sm:w-36">
              <button
                type="button"
                onClick={handleBookCourtallam}
                className="btn-press btn-emerald flex-1 sm:flex-none h-10 px-4 rounded-xl text-xs inline-flex items-center justify-center gap-1"
              >
                <span>Book</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setCourtallamOpen(true)}
                className="btn-press tariff-shine flex-1 sm:flex-none h-10 px-4 rounded-xl bg-[#10B981]/10 hover:bg-[#10B981]/20 border border-[#10B981]/35 text-[#10B981] text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
              >
                <span>View Details</span>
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
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider liquid-glass-dark text-[#F8FAFC]">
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
                    <div className="flex items-center justify-between text-xs text-[#0B1628]/80 mb-3 pb-3 border-b border-[#0B1628]/8">
                      <span className="inline-flex items-center gap-1 font-extrabold text-[#0B1628]">
                        <MapPin className="w-3.5 h-3.5" />
                        {route.distance}
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold">
                        <Clock className="w-3.5 h-3.5" />
                        {route.approxDuration}
                      </span>
                    </div>

                    <p className="text-xs text-[#0B1628]/80 leading-relaxed mb-3">
                      {route.description}
                    </p>

                    <ul className="space-y-1.5">
                      {route.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-[11px] text-[#0B1628]/90 font-semibold"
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
                      className="btn-press h-10 px-2 rounded-xl border border-[#10B981]/30 text-[#0B1628] text-xs font-extrabold flex items-center justify-center gap-1 hover:bg-[#10B981]/10"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>Chat</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleViewRouteTariff(route)}
                    className="btn-press tariff-shine w-full h-9 px-3 rounded-xl bg-[#10B981]/10 hover:bg-[#10B981]/20 border border-[#10B981]/35 text-xs font-extrabold text-[#10B981] flex items-center justify-center gap-1.5 transition-colors"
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
