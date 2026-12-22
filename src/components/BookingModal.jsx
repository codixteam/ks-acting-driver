import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import BookingCard from './BookingCard';

export default function BookingModal({ isOpen, onClose, initialServiceId }) {
  const categoryMap = {
    'minimum-trip': 'city-use',
    'city-local-trip': 'city-use',
    'local-trip': 'round-trip',
    'outstation-trip': 'round-trip',
    'one-way-drop': 'one-way',
  };

  const tripType = (initialServiceId && categoryMap[initialServiceId]) || 'one-way';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#0B1628]/65 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
            className="relative w-full max-w-lg my-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="btn-press absolute -top-3 -right-3 z-30 w-10 h-10 rounded-full bg-[#F8FAFC] text-[#0B1628] border border-[#0B1628]/12 shadow-glass flex items-center justify-center"
              aria-label="Close booking modal"
            >
              <X className="w-5 h-5" />
            </button>

            <BookingCard initialTripType={tripType} onBooked={onClose} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
