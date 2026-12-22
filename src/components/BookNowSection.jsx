import React from 'react';
import { Phone } from 'lucide-react';
import BookingCard from './BookingCard';
import { COMPANY_INFO } from '../data/pricing';

export default function BookNowSection({ bookingIntent }) {
  return (
    <section
      id="book-now"
      className="py-10 sm:py-14 lg:py-16 bg-[#F8FAFC] relative overflow-hidden border-b border-[#0B1628]/[0.06] scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full liquid-glass text-[11px] font-extrabold uppercase tracking-wider text-[#0B1628]/75 mb-3">
            <span>Direct Reservation</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1628] tracking-display">
            Book Your Driver
          </h2>

          <p className="text-sm font-bold text-[#0B1628]/55 font-tamil mt-1.5">
            உங்கள் டிரைவரை இப்போதே முன்பதிவு செய்யுங்கள்
          </p>
        </div>

        {/* Centered Interactive Booking Card */}
        <BookingCard bookingIntent={bookingIntent} />

        {/* Simple Minimal Tagline Under Booking Module */}
        <div className="mt-5 text-center space-y-2 max-w-lg mx-auto">
          <p className="text-xs sm:text-sm font-semibold text-[#0B1628]/60 leading-relaxed">
            Verified drivers · Exact map pickup · Flexible scheduling · Instant WhatsApp confirmation
          </p>
          <p className="text-xs text-[#0B1628]/55 flex items-center justify-center gap-1.5">
            <span>Need immediate dispatch?</span>
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="font-extrabold text-[#10B981] hover:underline inline-flex items-center gap-1"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{COMPANY_INFO.phoneFormatted}</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
