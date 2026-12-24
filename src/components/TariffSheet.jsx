import React from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useDragControls, useReducedMotion } from 'framer-motion';
import PopupLifecycle from './PopupLifecycle';
import { X, Info, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { TARIFF_META } from '../data/tariffConfig';
import { openWhatsApp, getTemplateForCategory } from '../utils/whatsapp';

/**
 * Shared Tariff Details Body
 * Strictly serial-ordered official breakdown, additional charges, applicable conditions,
 * and Official Tariff banner.
 */
export function TariffDetailContent({ tariff, onClose, onBookService }) {
  if (!tariff) return null;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#0B1628] text-[#F8FAFC] text-[10px] font-extrabold tracking-widest uppercase">
              Service {tariff.serialNo}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0B1628]/8 text-[#0B1628] text-[10px] font-extrabold uppercase tracking-wider border border-[#0B1628]/12">
              <Info className="w-3 h-3 text-[#0B1628]/70" />
              {TARIFF_META.label}
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B1628] tracking-display">
            {tariff.title}
          </h3>
          <p className="text-xs sm:text-sm font-bold text-[#0B1628]/75 font-tamil mt-0.5">
            {tariff.tamilTitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="btn-press w-10 h-10 rounded-full bg-[#0B1628]/6 hover:bg-[#0B1628]/12 text-[#0B1628] flex items-center justify-center shrink-0"
          aria-label="Close tariff popup"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Tariff Schedule Notice */}
      <div className="rounded-2xl bg-[#0B1628]/[0.04] border border-[#0B1628]/10 px-4 py-3 flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 text-[#0B1628]/70 shrink-0 mt-0.5" />
        <p className="text-xs text-[#0B1628]/75 leading-relaxed">
          <strong className="text-[#0B1628]">{TARIFF_META.label}:</strong>{' '}
          {TARIFF_META.disclaimer}
        </p>
      </div>

      {/* Serial-Order Pricing Breakdown Table */}
      <div className="rounded-2xl border border-[#0B1628]/10 overflow-hidden bg-[#F8FAFC]/80">
        <div className="px-4 py-2.5 bg-[#0B1628] text-[#F8FAFC] flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider">
          <div className="flex items-center gap-3">
            <span className="w-8">Sl.</span>
            <span>Tariff Breakdown</span>
          </div>
          <span>{TARIFF_META.isDemo ? 'Demo Rate' : 'Tariff Rate'}</span>
        </div>

        <div className="divide-y divide-[#0B1628]/8">
          {tariff.breakdown.map((row) => (
            <div
              key={row.slNo}
              className="px-4 py-3 flex items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3 min-w-0">
                <span className="w-8 text-xs font-mono font-extrabold text-[#0B1628]/70 shrink-0 pt-0.5">
                  0{row.slNo}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-[#0B1628] leading-snug">
                    {row.item}
                  </div>
                  {row.note && (
                    <div className="text-[11px] text-[#0B1628]/70 mt-0.5">
                      {row.note}
                    </div>
                  )}
                </div>
              </div>
              <span className="text-sm sm:text-base font-extrabold text-[#0B1628] whitespace-nowrap shrink-0 tabular-nums">
                {row.amount}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Charges & Conditions Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="rounded-2xl border border-[#0B1628]/10 bg-[#F8FAFC]/70 p-4">
          <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B1628]/75 mb-2.5">
            Additional Charges
          </h4>
          <ul className="space-y-2">
            {tariff.additionalCharges.map((chg, idx) => (
              <li
                key={idx}
                className="flex items-start justify-between gap-2 text-xs leading-snug"
              >
                <span className="text-[#0B1628]/75">{chg.label}</span>
                <span className="font-extrabold text-[#0B1628] text-right shrink-0">
                  {chg.value}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#0B1628]/10 bg-[#F8FAFC]/70 p-4">
          <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B1628]/75 mb-2.5">
            Applicable Conditions
          </h4>
          <ul className="space-y-1.5">
            {tariff.conditions.map((cond, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-[#0B1628]/75 leading-snug">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0B1628]/70 shrink-0 mt-0.5" />
                <span>{cond}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => {
            onClose();
            if (onBookService) onBookService(tariff.id);
          }}
          className="btn-press btn-emerald h-12 px-5 rounded-2xl text-sm flex items-center justify-center gap-2"
        >
          <span>Book {tariff.title}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => openWhatsApp(getTemplateForCategory(tariff.id))}
          className="btn-press h-12 px-5 rounded-2xl border border-[#10B981]/40 bg-[#10B981]/10 hover:bg-[#10B981]/20 text-[#0B1628] text-sm font-extrabold flex items-center justify-center gap-2"
        >
          <WhatsAppIcon className="w-4 h-4 text-[#10B981]" />
          <span>Confirm on WhatsApp</span>
        </button>
      </div>
    </div>
  );
}

/**
 * Responsive Liquid Glass Tariff Popup Container
 * - Mobile (< md): Draggable Liquid Glass bottom sheet
 * - Desktop (md+): Centered Liquid Glass popup modal container
 */
export function TariffBottomSheet({ tariff, isOpen, onClose, onBookService }) {
  const dragControls = useDragControls();
  const reduceMotion = useReducedMotion();
  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && tariff && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end md:items-center justify-center md:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${tariff.title} Tariff Details`}
        >
          <PopupLifecycle onClose={onClose} />
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.1 : 0.24 }}
            className="absolute inset-0 bg-[#0B1628]/60 md:backdrop-blur-md"
          />
          {/* Mobile: Liquid Glass Bottom Sheet */}
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { transform: 'translateY(100%)' }}
            animate={reduceMotion ? { opacity: 1 } : { transform: 'translateY(0%)' }}
            exit={reduceMotion ? { opacity: 0 } : { transform: 'translateY(100%)', transition: { duration: 0.26 } }}
            transition={{ duration: reduceMotion ? 0.1 : 0.36, ease: [0.32, 0.72, 0, 1] }}
            className="relative md:hidden w-full max-h-[88dvh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
          <motion.div
            drag="y"
            dragControls={dragControls}
            dragListener={false}
            dragMomentum={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.35 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 110 || info.velocity.y > 450) {
                onClose();
              }
            }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-h-[88dvh] rounded-t-[28px] bg-[#F8FAFC] border-t border-white flex flex-col overflow-hidden pb-safe shadow-[0_20px_48px_-16px_rgba(11,22,40,0.3)]"
          >
            <div onPointerDown={(event) => dragControls.start(event)} style={{ touchAction: 'none' }} className="flex justify-center pt-3 pb-3 shrink-0 cursor-grab active:cursor-grabbing">
              <span className="w-10 h-1.5 rounded-full bg-[#0B1628]/20" />
            </div>

            <div className="min-h-0 px-5 pb-5 overflow-y-auto overscroll-contain">
              <TariffDetailContent
                tariff={tariff}
                onClose={onClose}
                onBookService={onBookService}
              />
            </div>
          </motion.div>
          </motion.div>

          {/* Desktop: Centered Liquid Glass Popup Container */}
          <motion.div
            initial={{ opacity: 0, transform: reduceMotion ? 'none' : 'translateY(16px) scale(0.96)' }}
            animate={{ opacity: 1, transform: reduceMotion ? 'none' : 'translateY(0px) scale(1)' }}
            exit={{ opacity: 0, transform: reduceMotion ? 'none' : 'translateY(12px) scale(0.96)' }}
            transition={{ duration: reduceMotion ? 0.1 : 0.28, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative hidden md:flex flex-col w-full max-w-2xl max-h-[86vh] rounded-[30px] liquid-glass-strong bg-[#F8FAFC]/95 border border-[#F8FAFC]/90 shadow-[0_32px_80px_-16px_rgba(11,22,40,0.45)] overflow-hidden"
          >
            <div className="p-6 lg:p-7 overflow-y-auto overscroll-contain">
              <TariffDetailContent
                tariff={tariff}
                onClose={onClose}
                onBookService={onBookService}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
