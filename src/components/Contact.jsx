import React from 'react';
import { MapPin, Phone, ArrowUpRight } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import Logo from './Logo';
import { COMPANY_INFO } from '../data/pricing';
import { openWhatsApp, WHATSAPP_TEMPLATES } from '../utils/whatsapp';

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-12 sm:py-16 lg:py-20 bg-[#F8FAFC] relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Clean Minimal Header */}
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1628] tracking-display">
            Get In Touch
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-[#0B1628]/80 mt-1.5">
            Direct dispatch from Tenkasi — call, message, or visit us anytime.
          </p>
        </div>

        {/* Unified Liquid Glass Contact Hub */}
        <div className="rounded-[30px] overflow-hidden liquid-glass-strong grid grid-cols-1 lg:grid-cols-12 shadow-glass">
          {/* Left: Clean Interactive Contact Rows */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#0B1628]/8">
                <Logo variant="default" className="h-10 sm:h-11 w-auto" />
                <span className="px-2.5 py-1 rounded-full bg-[#0B1628]/[0.06] text-[10px] font-extrabold uppercase tracking-wider text-[#0B1628]/90">
                  Tenkasi
                </span>
              </div>

              {/* Clean list rows */}
              <div className="divide-y divide-[#0B1628]/8">
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="py-4 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-2xl bg-[#10B981]/10 text-[#10B981] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#0B1628]/80">
                        Phone
                      </div>
                      <div className="text-sm sm:text-base font-extrabold text-[#10B981] group-hover:underline truncate">
                        {COMPANY_INFO.phoneFormatted}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#0B1628]/80 group-hover:text-[#10B981] shrink-0 transition-colors" />
                </a>

                <button
                  type="button"
                  onClick={() => openWhatsApp(WHATSAPP_TEMPLATES.GENERAL_INQUIRY())}
                  className="w-full py-4 flex items-center justify-between gap-3 text-left group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-2xl bg-[#10B981]/10 text-[#10B981] flex items-center justify-center shrink-0">
                      <WhatsAppIcon className="w-4 h-4 text-[#10B981]" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#0B1628]/80">
                        WhatsApp
                      </div>
                      <div className="text-sm sm:text-base font-extrabold text-[#10B981] group-hover:underline truncate">
                        Instant Dispatch Chat
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#0B1628]/80 group-hover:text-[#10B981] shrink-0 transition-colors" />
                </button>

                <a
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-2xl bg-[#0B1628]/[0.06] text-[#0B1628] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#0B1628]/80">
                        Office
                      </div>
                      <div className="text-xs sm:text-sm font-extrabold text-[#0B1628] leading-snug">
                        #6, Near Omni Bus Stand, Tenkasi – {COMPANY_INFO.pincode}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#0B1628]/80 group-hover:text-[#0B1628] shrink-0 transition-colors" />
                </a>
              </div>
            </div>

            {/* Compact Dual Primary Actions */}
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="btn-press btn-emerald h-12 px-4 rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-1.5"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>

              <button
                type="button"
                onClick={() => openWhatsApp(WHATSAPP_TEMPLATES.GENERAL_INQUIRY())}
                className="btn-press h-12 px-4 rounded-2xl bg-[#0B1628] hover:bg-[#0B1628]/90 text-[#F8FAFC] text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#10B981]" />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Right: Edge-to-Edge Map with Floating Liquid Glass Directions Pill */}
          <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[320px] lg:min-h-[380px] bg-[#0B1628]/5 border-t lg:border-t-0 lg:border-l border-[#0B1628]/8">
            <iframe
              title="KAYESH Location Map"
              src="https://maps.google.com/maps?q=Omni+Bus+Stand,+Tenkasi,+Tamil+Nadu&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 absolute inset-0"
              loading="lazy"
              allowFullScreen=""
              referrerPolicy="no-referrer-when-downgrade"
            />

            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl liquid-glass-dark text-[#F8FAFC]">
              <div className="flex items-center gap-2 min-w-0">
                <MapPin className="w-4 h-4 text-[#10B981] shrink-0" />
                <span className="text-xs font-bold truncate">
                  Omni Bus Stand, Tenkasi
                </span>
              </div>
              <a
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press px-3 py-1.5 rounded-xl bg-[#10B981] text-[#0B1628] text-[11px] font-extrabold shrink-0 inline-flex items-center gap-1"
              >
                <span>Directions</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
