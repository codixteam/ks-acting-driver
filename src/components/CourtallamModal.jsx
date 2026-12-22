import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Compass, MapPin, CheckCircle2, ArrowRight, Droplets } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { openWhatsApp } from '../utils/whatsapp';

/**
 * Responsive Liquid Glass Popup for the Courtallam Falls Guided Package
 * - Mobile (< md): Draggable Liquid Glass bottom sheet
 * - Desktop (md+): Centered Liquid Glass modal container
 */
export default function CourtallamModal({ pkg, isOpen, onClose, onBookPackage }) {
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!pkg || typeof document === 'undefined') return null;

  const handleWhatsApp = () => {
    const msg = `Hello KAYESH,

I would like to book the Courtallam Falls Guided Package (Main Falls, Five Falls, Old Courtallam, etc.).

Please share driver availability and package fare details.`;
    openWhatsApp(msg);
  };

  const content = (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0B1628] text-[#F8FAFC] text-[10px] font-extrabold uppercase tracking-widest mb-1.5">
            <Droplets className="w-3 h-3 text-[#10B981]" />
            <span>{pkg.badge}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B1628] tracking-display">
            {pkg.title}
          </h3>
          <p className="text-xs sm:text-sm font-bold text-[#0B1628]/80 font-tamil mt-0.5">
            {pkg.tamilTitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="btn-press w-10 h-10 rounded-full bg-[#0B1628]/10 hover:bg-[#0B1628]/20 text-[#0B1628] flex items-center justify-center shrink-0"
          aria-label="Close package details"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Driver Guidance Banner */}
      <div className="rounded-2xl bg-[#0B1628] text-[#F8FAFC] p-4 flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-[#10B981]/20 text-[#10B981] flex items-center justify-center shrink-0 mt-0.5">
          <Compass className="w-4 h-4" />
        </div>
        <div>
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#10B981]">
            Driver-Guided Local Tour
          </div>
          <p className="text-xs sm:text-sm text-[#F8FAFC]/80 mt-1 leading-relaxed">
            {pkg.guideNote}
          </p>
        </div>
      </div>

      {/* Available Places & Waterfalls */}
      <div>
        <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B1628]/80 mb-2.5">
          Available Places &amp; Waterfalls
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {pkg.places.map((place) => (
            <div
              key={place.name}
              className="rounded-2xl bg-white border border-[#0B1628]/10 p-3 flex items-start gap-2.5"
            >
              <MapPin className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-extrabold text-[#0B1628] leading-snug">
                  {place.name}
                </div>
                <div className="text-[10px] font-bold text-[#0B1628]/80 font-tamil">
                  {place.tamil}
                </div>
                <p className="text-[11px] text-[#0B1628]/80 mt-0.5 leading-snug">
                  {place.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Driver Guidance Highlights */}
      <div className="rounded-2xl bg-[#0B1628]/[0.04] border border-[#0B1628]/10 p-4">
        <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B1628]/80 mb-2.5">
          What Your KAYESH Driver Provides
        </h4>
        <ul className="space-y-1.5">
          {pkg.driverHighlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs text-[#0B1628]/90 leading-snug"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => {
            onClose();
            if (onBookPackage) onBookPackage();
          }}
          className="btn-press btn-emerald h-12 px-5 rounded-2xl text-sm flex items-center justify-center gap-2"
        >
          <span>Book Courtallam Package</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={handleWhatsApp}
          className="btn-press h-12 px-5 rounded-2xl border border-[#10B981]/40 bg-[#10B981]/10 hover:bg-[#10B981]/20 text-[#0B1628] text-sm font-extrabold flex items-center justify-center gap-2"
        >
          <WhatsAppIcon className="w-4 h-4 text-[#10B981]" />
          <span>Ask Fare on WhatsApp</span>
        </button>
      </div>
    </div>
  );

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-end md:items-center justify-center bg-[#0B1628]/60 backdrop-blur-md md:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Courtallam Falls Package Details"
        >
          {/* Mobile: Bottom Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.34 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.35 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 110 || info.velocity.y > 450) {
                onClose();
              }
            }}
            onClick={(e) => e.stopPropagation()}
            className="md:hidden w-full max-h-[88dvh] rounded-t-[28px] bg-[#F8FAFC] border-t border-white flex flex-col overflow-hidden pb-safe shadow-[0_24px_70px_-16px_rgba(11,22,40,0.45)]"
          >
            <div className="flex justify-center pt-3 pb-2 shrink-0 cursor-grab active:cursor-grabbing">
              <span className="w-10 h-1.5 rounded-full bg-[#0B1628]/20" />
            </div>
            <div className="px-5 pb-5 overflow-y-auto overscroll-contain">
              {content}
            </div>
          </motion.div>

          {/* Desktop: Centered Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', bounce: 0.08, duration: 0.32 }}
            onClick={(e) => e.stopPropagation()}
            className="hidden md:flex flex-col w-full max-w-2xl max-h-[86vh] rounded-[30px] bg-[#F8FAFC]/95 backdrop-blur-2xl border border-white shadow-[0_32px_80px_-16px_rgba(11,22,40,0.45)] overflow-hidden"
          >
            <div className="p-6 lg:p-7 overflow-y-auto overscroll-contain">
              {content}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
