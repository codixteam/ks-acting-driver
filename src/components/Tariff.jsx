import React, { useState } from 'react';
import {
  Clock,
  Compass,
  MapPin,
  RotateCcw,
  Navigation,
  Milestone,
  Moon,
  AlertTriangle,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import { TARIFF_CATEGORIES, TARIFF_META, getTariffById } from '../data/tariffConfig';
import { TariffBottomSheet } from './TariffSheet';
import { openWhatsApp, WHATSAPP_TEMPLATES } from '../utils/whatsapp';
import MobileAutoCarousel from './MobileAutoCarousel';

/**
 * KAYESH Official Tariff Guide (Serial 01–08 + Custom Quote = 3x3 Desktop Grid)
 * - ZERO prices exposed by default (booking remains the primary goal)
 * - Clicking any tile opens the Liquid Glass popup container
 */
export default function Tariff({ onOpenBooking }) {
  const [selectedId, setSelectedId] = useState(null);
  const selectedTariff = selectedId ? getTariffById(selectedId) : null;

  const renderIcon = (id) => {
    switch (id) {
      case 'minimum-trip':
        return <Clock className="w-4 h-4" />;
      case 'city-local-trip':
        return <Compass className="w-4 h-4" />;
      case 'local-trip':
        return <MapPin className="w-4 h-4" />;
      case 'same-day-return':
        return <RotateCcw className="w-4 h-4" />;
      case 'outstation-trip':
        return <Navigation className="w-4 h-4" />;
      case 'one-way-drop':
        return <Milestone className="w-4 h-4" />;
      case 'night-charges':
        return <Moon className="w-4 h-4" />;
      case 'cancellation-charge':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <section
      id="tariff"
      className="py-12 sm:py-16 lg:py-20 bg-[#F8FAFC] relative overflow-hidden border-b border-[#0B1628]/[0.06] scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Clean Executive Header */}
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1628] tracking-display">
            Tariff Guide
          </h2>
          <p className="text-xs sm:text-sm font-medium text-[#0B1628]/55 mt-1.5">
            Select any service to view its official rates, extra charges, and conditions.
          </p>
        </div>

        {/* Horizontal Center-Scroll on Mobile, Symmetrical 3x3 Grid on Desktop */}
        <MobileAutoCarousel
          gridClassName="md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-4"
          cardWidthClass="w-[76vw] max-w-[280px]"
          intervalMs={3700}
          ariaLabel="Official tariff guide"
        >
          {TARIFF_CATEGORIES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => setSelectedId(service.id)}
              className="btn-press group h-full text-left rounded-[24px] p-5 liquid-glass hover:bg-white/95 hover:border-[#10B981]/40 hover:shadow-glass transition-all flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-3 w-full">
                <div className="w-10 h-10 rounded-2xl bg-[#0B1628] text-[#F8FAFC] flex items-center justify-center shrink-0">
                  {renderIcon(service.id)}
                </div>
                <span className="text-[11px] font-mono font-bold text-[#0B1628]/35">
                  {service.serialNo}
                </span>
              </div>

              <div className="w-full">
                <h3 className="text-base font-extrabold text-[#0B1628] tracking-display leading-snug">
                  {service.title}
                </h3>
                {service.subtitle && (
                  <p className="text-[11px] text-[#0B1628]/55 mt-1 leading-snug line-clamp-2">
                    {service.subtitle}
                  </p>
                )}
                <p className="text-[11px] font-semibold text-[#0B1628]/45 font-tamil mt-1">
                  {service.tamilTitle}
                </p>
              </div>

              <div className="pt-3 border-t border-[#0B1628]/8 flex items-center justify-between w-full text-xs">
                <span className="font-bold text-[#10B981] group-hover:underline">
                  View Tariff
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#0B1628]/35 group-hover:text-[#10B981] transition-colors" />
              </div>
            </button>
          ))}

          {/* 9th Tile: Custom Quote (keeps the 3x3 grid symmetrical!) */}
          <button
            key="custom-quote"
            type="button"
            onClick={() => openWhatsApp(WHATSAPP_TEMPLATES.GENERAL_INQUIRY())}
            className="btn-press group h-full text-left rounded-[24px] p-5 bg-[#0B1628] text-[#F8FAFC] hover:bg-[#0B1628]/95 transition-all flex flex-col justify-between gap-4 shadow-glass"
          >
            <div className="flex items-start justify-between gap-3 w-full">
              <span className="px-2.5 py-1 rounded-full bg-[#F8FAFC]/10 text-[10px] font-bold uppercase tracking-wider text-[#F8FAFC]/80">
                Custom Trip
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#10B981]" />
            </div>

            <div className="w-full">
              <h3 className="text-base font-extrabold tracking-display leading-snug">
                Need a custom quote?
              </h3>
              <p className="text-[11px] text-[#F8FAFC]/60 mt-1 leading-relaxed">
                Multi-day tours, corporate duty, or other city drops.
              </p>
            </div>

            <div className="pt-3 border-t border-[#F8FAFC]/10 flex items-center justify-between w-full text-xs">
              <span className="font-bold text-[#10B981] group-hover:underline">
                Ask on WhatsApp
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#F8FAFC]/50 group-hover:text-[#10B981] transition-colors" />
            </div>
          </button>
        </MobileAutoCarousel>

        {/* Minimal Official Tariff Footnote */}
        <p className="mt-6 text-center text-[11px] text-[#0B1628]/45 flex items-center justify-center gap-1.5">
          <Info className="w-3.5 h-3.5 shrink-0" />
          <span>
            {TARIFF_META.label} · Driver charges only. Final fare confirmed on WhatsApp.
          </span>
        </p>
      </div>

      {/* Liquid Glass Popup Container */}
      <TariffBottomSheet
        tariff={selectedTariff}
        isOpen={Boolean(selectedTariff)}
        onClose={() => setSelectedId(null)}
        onBookService={onOpenBooking}
      />
    </section>
  );
}
