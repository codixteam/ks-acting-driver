import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Phone, Menu, X } from 'lucide-react';
import Logo from './Logo';
import WhatsAppIcon from './WhatsAppIcon';
import { COMPANY_INFO } from '../data/pricing';
import { openWhatsApp, WHATSAPP_TEMPLATES } from '../utils/whatsapp';

export default function Navbar({ onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = ['home', 'book-now', 'services', 'routes', 'tariff', 'about', 'contact'];
      const scrollPosition = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Routes', href: '#routes', id: 'routes' },
    { name: 'Tariff', href: '#tariff', id: 'tariff' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 pt-safe px-3 sm:px-5 lg:px-8 ${
        scrolled ? 'pt-2 sm:pt-2.5' : 'pt-2.5 sm:pt-3.5'
      }`}
    >
      <div
        className={`max-w-6xl mx-auto rounded-full px-3 sm:px-4 lg:px-5 transition-all duration-300 flex items-center justify-between gap-2 sm:gap-3 ${
          scrolled
            ? 'py-1.5 sm:py-2 bg-[#F8FAFC]/75 backdrop-blur-2xl backdrop-saturate-[190%] border border-[#0B1628]/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_36px_-10px_rgba(11,22,40,0.16)]'
            : 'py-2 sm:py-2.5 bg-[#F8FAFC]/60 backdrop-blur-2xl backdrop-saturate-[180%] border border-[#0B1628]/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_28px_-12px_rgba(11,22,40,0.12)]'
        }`}
      >
        {/* KAYESH Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="group flex items-center rounded-full focus:outline-none pl-0.5 shrink-0"
          aria-label="KAYESH Homepage"
        >
          <Logo variant="navbar" />
        </a>

        {/* Desktop Floating Liquid Glass Navigation */}
        <nav className="hidden lg:flex items-center gap-0.5 bg-[#0B1628]/[0.045] backdrop-blur-md border border-[#0B1628]/[0.06] rounded-full p-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative text-xs font-bold px-3.5 py-1.5 rounded-full transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[#F8FAFC]'
                    : 'text-[#0B1628]/70 hover:text-[#0B1628]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                    className="absolute inset-0 rounded-full bg-[#0B1628] shadow-sm -z-10"
                  />
                )}
                <span>{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <a
            href={`tel:${COMPANY_INFO.phone}`}
            className="btn-press inline-flex items-center gap-1.5 text-xs font-extrabold text-[#10B981] hover:bg-[#10B981]/10 px-3 py-1.5 rounded-full transition-colors whitespace-nowrap"
            title="Call KAYESH"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{COMPANY_INFO.phoneFormatted}</span>
          </a>

          <button
            type="button"
            onClick={() => openWhatsApp(WHATSAPP_TEMPLATES.GENERAL_INQUIRY())}
            className="btn-press w-9 h-9 rounded-full bg-[#10B981]/12 hover:bg-[#10B981]/22 border border-[#10B981]/30 flex items-center justify-center"
            title="Chat on WhatsApp"
            aria-label="Chat on WhatsApp"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#10B981]" />
          </button>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="btn-press btn-emerald px-4 py-2 rounded-full text-xs tracking-wide whitespace-nowrap"
          >
            Book Now
          </button>
        </div>

        {/* Mobile Trigger */}
        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="btn-press btn-emerald px-3.5 py-2 rounded-full text-xs"
          >
            Book Now
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="btn-press w-9 h-9 rounded-full bg-[#0B1628]/[0.06] text-[#0B1628] border border-[#0B1628]/10 flex items-center justify-center"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Liquid Glass Menu Card */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.28 }}
            className="md:hidden max-w-6xl mx-auto mt-2 rounded-[26px] p-3 bg-[#F8FAFC]/90 backdrop-blur-2xl backdrop-saturate-[190%] border border-[#0B1628]/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_20px_48px_-14px_rgba(11,22,40,0.22)]"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`px-4 py-3 rounded-2xl text-sm font-bold flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-[#0B1628] text-[#F8FAFC]'
                        : 'text-[#0B1628]/80 hover:bg-[#0B1628]/5'
                    }`}
                  >
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </div>

            <div className="mt-3 pt-3 border-t border-[#0B1628]/10 grid grid-cols-2 gap-2">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="btn-press flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981] text-xs font-extrabold"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openWhatsApp(WHATSAPP_TEMPLATES.GENERAL_INQUIRY());
                }}
                className="btn-press btn-emerald flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-xs"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#0B1628]" />
                <span>WhatsApp</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
