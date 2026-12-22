import React from 'react';
import { CalendarCheck, Shield, Clock, ReceiptText, MapPin } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import MobileAutoCarousel from './MobileAutoCarousel';

export default function WhyChooseUs() {
  const points = [
    {
      title: 'Effortless WhatsApp Booking',
      tamilTitle: 'எளிய வாட்ஸ்அப் முன்பதிவு',
      description:
        'Reserve an acting driver in seconds with a pre-filled WhatsApp message — no account creation required.',
      icon: CalendarCheck,
    },
    {
      title: 'Local & Outstation Reach',
      tamilTitle: 'உள்ளூர் & வெளியூர் சேவை',
      description:
        'From quick town errands in Tenkasi to multi-day interstate tours across Tamil Nadu and Kerala.',
      icon: MapPin,
    },
    {
      title: 'Flexible Duration Options',
      tamilTitle: 'நெகிழ்வான கால அளவு',
      description:
        'Choose hourly local slots, full-day outstation schedules, or direct one-way airport and railway drops.',
      icon: Clock,
    },
    {
      title: 'On-Demand Tariff Clarity',
      tamilTitle: 'வெளிப்படையான கட்டண விபரம்',
      description:
        'Tap View Tariff on any service for a clean serial breakdown, extra charges, and clear conditions.',
      icon: ReceiptText,
    },
    {
      title: 'Direct Location Sharing',
      tamilTitle: 'நேரடி இருப்பிடப் பகிர்வு',
      description:
        'Send exact map coordinates and Google Maps links directly to our Tenkasi dispatch desk.',
      icon: WhatsAppIcon,
    },
    {
      title: 'Safe & Experienced Drivers',
      tamilTitle: 'பாதுகாப்பான அனுபவமிக்க டிரைவர்கள்',
      description:
        'Courteous, verified chauffeurs skilled in manual & automatic transmissions, night drives, and ghat roads.',
      icon: Shield,
    },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#F8FAFC] relative overflow-hidden border-b border-[#0B1628]/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full liquid-glass text-[11px] font-bold uppercase tracking-wider text-[#0B1628]/75 mb-3">
            <span>Why KAYESH</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1628] tracking-display">
            Built for Peace of Mind
          </h2>

          <p className="text-sm font-semibold text-[#0B1628]/55 font-tamil mt-1.5">
            ஏன் கயேஷ் தேர்வு செய்ய வேண்டும்?
          </p>
        </div>

        <MobileAutoCarousel
          gridClassName="md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-5"
          cardWidthClass="w-[78vw] max-w-[285px]"
          intervalMs={3500}
          ariaLabel="Why choose KAYESH"
        >
          {points.map((pt) => {
            const Icon = pt.icon;
            return (
              <div
                key={pt.title}
                className="h-full rounded-[26px] liquid-glass p-5 sm:p-6 hover:shadow-glass transition-all"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#0B1628] text-[#F8FAFC] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-[#0B1628] tracking-display">
                  {pt.title}
                </h3>
                <p className="text-xs font-semibold text-[#0B1628]/55 font-tamil mt-0.5 mb-2">
                  {pt.tamilTitle}
                </p>
                <p className="text-xs sm:text-sm text-[#0B1628]/65 leading-relaxed">
                  {pt.description}
                </p>
              </div>
            );
          })}
        </MobileAutoCarousel>
      </div>
    </section>
  );
}
