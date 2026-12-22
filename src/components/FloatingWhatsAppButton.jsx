import React from 'react';
import WhatsAppIcon from './WhatsAppIcon';
import { openWhatsApp, WHATSAPP_TEMPLATES } from '../utils/whatsapp';

/**
 * Clean minimal floating WhatsApp button (mobile bottom bar removed as requested)
 */
export default function FloatingWhatsAppButton() {
  const handleWhatsApp = () => {
    openWhatsApp(WHATSAPP_TEMPLATES.GENERAL_INQUIRY());
  };

  return (
    <button
      type="button"
      onClick={handleWhatsApp}
      className="btn-press btn-emerald fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-13 h-13 sm:h-14 sm:w-auto sm:px-5 rounded-full flex items-center justify-center gap-2 shadow-glass-dark border border-[#F8FAFC]/25 p-3.5 sm:p-0"
      aria-label="Chat with KAYESH on WhatsApp"
      title="Chat with KAYESH on WhatsApp"
    >
      <WhatsAppIcon className="w-6 h-6 text-[#0B1628]" />
      <span className="hidden sm:inline text-sm font-extrabold">WhatsApp</span>
    </button>
  );
}
