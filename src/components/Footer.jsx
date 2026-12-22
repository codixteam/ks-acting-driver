import React from 'react';
import { Phone, MapPin, ArrowUp } from 'lucide-react';
import Logo from './Logo';
import WhatsAppIcon from './WhatsAppIcon';
import { COMPANY_INFO } from '../data/pricing';
import { openWhatsApp, WHATSAPP_TEMPLATES } from '../utils/whatsapp';

export default function Footer({ onOpenBooking }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Routes', href: '#routes' },
    { name: 'Tariff', href: '#tariff' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#0B1628] text-[#F8FAFC] border-t border-[#F8FAFC]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Logo variant="footer" />

            <p className="text-[#F8FAFC]/65 text-sm leading-relaxed mt-5 max-w-sm">
              {COMPANY_INFO.description}
            </p>

            <p className="text-xs text-[#F8FAFC]/50 font-tamil mt-3">
              {COMPANY_INFO.taglineTamil}
            </p>
          </div>

          {/* Links */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#F8FAFC]/50 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[#F8FAFC]/75 hover:text-[#F8FAFC] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#F8FAFC]/50 mb-4">
              Contact Dispatch
            </h4>

            <div className="space-y-3 text-sm mb-6">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
                <div>
                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="font-extrabold text-[#10B981] hover:underline"
                  >
                    {COMPANY_INFO.phoneFormatted}
                  </a>
                  <span className="block text-xs text-[#F8FAFC]/50">
                    Direct booking & dispatch
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F8FAFC]/55 shrink-0 mt-1" />
                <div>
                  <span className="text-[#F8FAFC]/80 font-semibold">
                    {COMPANY_INFO.address}
                  </span>
                  <span className="block text-xs text-[#F8FAFC]/50">
                    Pincode: {COMPANY_INFO.pincode}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="btn-press btn-emerald h-11 px-4 rounded-xl text-xs"
              >
                Book Now
              </button>
              <button
                type="button"
                onClick={() => openWhatsApp(WHATSAPP_TEMPLATES.GENERAL_INQUIRY())}
                className="btn-press h-11 px-4 rounded-xl border border-[#10B981]/40 bg-[#10B981]/15 hover:bg-[#10B981]/25 text-[#F8FAFC] text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#10B981]" />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#F8FAFC]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8FAFC]/50">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} {COMPANY_INFO.name}. {COMPANY_INFO.tagline}
          </div>

          <div className="text-center">
            Developed by{' '}
            <a
              href="https://team-codix.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-extrabold text-[#10B981] hover:underline"
            >
              Team Codix
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span>Tenkasi, Tamil Nadu, India</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="btn-press w-9 h-9 rounded-full bg-[#F8FAFC]/10 hover:bg-[#F8FAFC]/18 text-[#F8FAFC] flex items-center justify-center"
              title="Scroll to top"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
