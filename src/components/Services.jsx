import React, { useState } from 'react';
import {
  Clock,
  Compass,
  MapPin,
  RotateCcw,
  Navigation,
  Milestone,
  ArrowRight,
  Check,
  ReceiptText,
} from 'lucide-react';
import { SERVICES } from '../data/services';
import { getTariffById } from '../data/tariffConfig';
import { TariffBottomSheet } from './TariffSheet';
import MobileAutoCarousel from './MobileAutoCarousel';

export default function Services({ onOpenBooking }) {
  const [selectedTariffId, setSelectedTariffId] = useState(null);

  const selectedTariff = selectedTariffId ? getTariffById(selectedTariffId) : null;

  const renderIcon = (name) => {
    switch (name) {
      case 'Clock':
        return <Clock className="w-5 h-5" />;
      case 'Compass':
        return <Compass className="w-5 h-5" />;
      case 'MapPin':
        return <MapPin className="w-5 h-5" />;
      case 'RotateCcw':
        return <RotateCcw className="w-5 h-5" />;
      case 'Navigation':
        return <Navigation className="w-5 h-5" />;
      case 'Milestone':
        return <Milestone className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  const handleViewTariff = (id) => {
    setSelectedTariffId(id);
  };

  const handleCloseTariff = () => {
    setSelectedTariffId(null);
  };

  return (
    <section
      id="services"
      className="py-12 sm:py-16 lg:py-20 bg-[#F8FAFC] relative overflow-hidden border-b border-[#0B1628]/[0.06] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full liquid-glass text-[11px] font-extrabold uppercase tracking-wider text-[#0B1628]/75 mb-3">
            <span>Five Service Categories</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1628] tracking-display">
            Acting Driver Services
          </h2>

          <p className="text-sm font-bold text-[#0B1628]/70 font-tamil mt-1.5">
            எங்கள் டிரைவர் சேவைகள்
          </p>

          <p className="text-xs sm:text-sm text-[#0B1628]/75 mt-2.5 leading-relaxed">
            Choose the service that fits your journey. Pricing is kept clean and hidden until you tap <span className="font-extrabold text-[#0B1628]">View Tariff</span>.
          </p>
        </div>

        {/* Service Cards: Horizontal Auto-Scroll on Mobile, Grid on Desktop */}
        <MobileAutoCarousel
          gridClassName="md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-5 lg:gap-6"
          cardWidthClass="w-[82vw] max-w-[320px]"
          ariaLabel="Acting driver services"
        >
          {SERVICES.map((service) => {
            const isSelected = selectedTariffId === service.id;
            return (
              <div
                key={service.id}
                className={`h-full rounded-[26px] liquid-glass p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 ${
                  service.group === 'intercity' ? 'lg:col-span-1' : ''
                } ${
                  isSelected
                    ? 'ring-2 ring-[#10B981] border-[#10B981]/50 shadow-glass'
                    : 'hover:shadow-glass'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#0B1628] text-[#F8FAFC] flex items-center justify-center shrink-0">
                      {renderIcon(service.iconName)}
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#0B1628]/[0.06] text-[#0B1628]/75 text-[11px] font-extrabold tracking-wide">
                      {service.serialNo} • {service.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-[#0B1628] tracking-display">
                    {service.title}
                  </h3>
                  <p className="text-xs font-bold text-[#0B1628]/70 font-tamil mt-0.5 mb-3">
                    {service.tamilTitle}
                  </p>

                  <p className="text-xs sm:text-sm text-[#0B1628]/75 leading-relaxed mb-4">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6 pt-4 border-t border-[#0B1628]/8">
                    {service.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-[#0B1628]/75 font-bold"
                      >
                        <Check className="w-3.5 h-3.5 text-[#0B1628]/70 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Primary action: View Tariff */}
                <div className="pt-2 space-y-2">
                  <button
                    type="button"
                    onClick={() => handleViewTariff(service.id)}
                    className="btn-press tariff-shine btn-tariff w-full flex items-center justify-between gap-2.5 text-left"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="btn-tariff-icon w-8 h-8 rounded-lg bg-[#0B1628] text-[#34D399] flex items-center justify-center shrink-0 shadow-sm">
                        <ReceiptText className="w-4 h-4" />
                      </span>
                      <span className="flex flex-col leading-tight min-w-0">
                        <span className="text-[13.5px] font-extrabold tracking-tight text-[#0B1628]">
                          {isSelected ? 'Hide Tariff' : 'View Tariff'}
                        </span>
                        <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#0B1628]/75">
                          {isSelected ? 'Tap to close' : 'See official rates'}
                        </span>
                      </span>
                    </span>
                    <span className="btn-tariff-arrow w-7 h-7 rounded-full bg-[#0B1628]/12 flex items-center justify-center shrink-0 text-[#0B1628]">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenBooking(service.id)}
                    className="btn-press card-secondary-action w-full h-11 px-4 rounded-2xl border border-[#0B1628]/15 bg-white hover:bg-[#F1F5F9] text-[#0B1628]/80 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-4 h-4" />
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
