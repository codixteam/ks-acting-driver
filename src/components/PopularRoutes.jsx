import React, { useState } from 'react';
import { MapPin, ArrowRight, Clock, Navigation, ReceiptText } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { POPULAR_ROUTES } from '../data/routes';
import { getTariffById } from '../data/tariffConfig';
import { TariffBottomSheet } from './TariffSheet';
import { openWhatsApp, WHATSAPP_TEMPLATES } from '../utils/whatsapp';
import MobileAutoCarousel from './MobileAutoCarousel';

export default function PopularRoutes({ onOpenBooking }) {
  const [selectedTariffId, setSelectedTariffId] = useState(null);
  const [selectedRouteLabel, setSelectedRouteLabel] = useState('');

  const selectedTariff = selectedTariffId ? getTariffById(selectedTariffId) : null;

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
                    <span className="tariff-pulse-dot" aria-hidden="true" />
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
    </section>
  );
}
