import React from 'react';
import {
  MousePointerClick,
  MapPin,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { openWhatsApp, WHATSAPP_TEMPLATES } from '../utils/whatsapp';
import MobileAutoCarousel from './MobileAutoCarousel';

export default function HowItWorks({ onOpenBooking }) {
  const steps = [
    {
      number: '01',
      title: 'Choose Your Service',
      tamilTitle: 'சேவையை தேர்ந்தெடுக்கவும்',
      description:
        'Select from Minimum Trip, City Local, Out-of-Town, Same-Day Return, Outstation, or One-Way Drop and inspect official tariff details on demand.',
      icon: MousePointerClick,
    },
    {
      number: '02',
      title: 'Pin Exact Locations',
      tamilTitle: 'துல்லியமான இடத்தை குறிக்கவும்',
      description:
        'Search, use your current GPS location, or drag the marker on our interactive map for accurate From and To points.',
      icon: MapPin,
    },
    {
      number: '03',
      title: 'Send via WhatsApp',
      tamilTitle: 'வாட்ஸ்அப்பில் உறுதிப்படுத்தவும்',
      description:
        'Your trip details, coordinates, and Google Maps links are pre-filled directly into WhatsApp for rapid confirmation.',
      icon: MessageSquare,
    },
    {
      number: '04',
      title: 'Driver Arrives Promptly',
      tamilTitle: 'டிரைவர் வருகை உறுதி',
      description:
        'A verified KAYESH chauffeur arrives on schedule at your pinned spot to drive your personal car safely.',
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#F8FAFC] relative overflow-hidden border-b border-[#0B1628]/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full liquid-glass text-[11px] font-extrabold uppercase tracking-wider text-[#0B1628]/75 mb-3">
            <span>Four Simple Steps</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1628] tracking-display">
            How KAYESH Works
          </h2>

          <p className="text-sm font-bold text-[#0B1628]/55 font-tamil mt-1.5">
            முன்பதிவு செய்வது எப்படி?
          </p>
        </div>

        <MobileAutoCarousel
          gridClassName="md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-5"
          cardWidthClass="w-[78vw] max-w-[280px]"
          intervalMs={3600}
          ariaLabel="Booking steps"
        >
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="h-full rounded-[26px] liquid-glass p-5 sm:p-6 flex flex-col justify-between hover:shadow-glass transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 sm:mb-5">
                    <span className="text-2xl font-extrabold font-mono text-[#0B1628]/30">
                      {step.number}
                    </span>
                    <div className="w-11 h-11 rounded-2xl bg-[#0B1628] text-[#F8FAFC] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-base font-extrabold text-[#0B1628] tracking-display">
                    {step.title}
                  </h3>
                  <p className="text-xs font-bold text-[#0B1628]/55 font-tamil mt-0.5 mb-2">
                    {step.tamilTitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#0B1628]/65 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </MobileAutoCarousel>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="btn-press btn-emerald h-12 px-7 rounded-full text-sm inline-flex items-center gap-2"
          >
            <span>Start Booking</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => openWhatsApp(WHATSAPP_TEMPLATES.GENERAL_INQUIRY())}
            className="btn-press h-12 px-6 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 hover:bg-[#10B981]/18 text-[#0B1628] text-sm font-extrabold inline-flex items-center gap-2"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#10B981]" />
            <span>Chat on WhatsApp</span>
          </button>
        </div>
      </div>
    </section>
  );
}
