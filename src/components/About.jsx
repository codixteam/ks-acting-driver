import React from 'react';
import { MapPin, Phone, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/pricing';

export default function About({ onOpenBooking }) {
  return (
    <section
      id="about"
      className="py-12 sm:py-16 lg:py-20 bg-[#F8FAFC] relative overflow-hidden border-b border-[#0B1628]/[0.07] scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Minimal Logo Showcase */}
          <div className="md:col-span-5 flex justify-center md:justify-start">
            <div className="w-full max-w-xs sm:max-w-sm rounded-[28px] liquid-glass p-8 sm:p-10 flex flex-col items-center text-center">
              <img
                src="/images/kayesh-logo.png"
                alt="KAYESH — Your Driver, Anytime."
                width="1204"
                height="655"
                className="w-52 sm:w-60 h-auto object-contain"
                loading="lazy"
                decoding="async"
              />
              <div className="mt-5 pt-4 border-t border-[#0B1628]/8 w-full flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#0B1628]/80">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>Near Omni Bus Stand, Tenkasi</span>
              </div>
            </div>
          </div>

          {/* Right: Minimal About Copy */}
          <div className="md:col-span-7 text-center md:text-left">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1628]/80 mb-3">
              About {COMPANY_INFO.name}
            </p>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1628] tracking-[-0.03em] leading-[1.08]">
              Your car.
              <span className="block text-[#0B1628]/80">Our responsibility.</span>
            </h2>

            <p className="text-xs sm:text-sm font-medium text-[#0B1628]/80 font-tamil mt-2.5">
              உங்கள் காரில் பாதுகாப்பான, வசதியான பயணம்
            </p>

            <p className="text-sm sm:text-[15px] text-[#0B1628]/80 leading-relaxed mt-4 max-w-md mx-auto md:mx-0">
              Verified acting drivers for your personal car across Tenkasi, nearby towns, and outstation routes — reliable, courteous, and ready anytime.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-4">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="btn-press btn-emerald h-11 px-6 rounded-full text-sm inline-flex items-center gap-2"
              >
                <span>Book a Driver</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="btn-press inline-flex items-center gap-1.5 text-sm font-bold text-[#10B981] hover:underline"
              >
                <Phone className="w-4 h-4" />
                <span>{COMPANY_INFO.phoneFormatted}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
