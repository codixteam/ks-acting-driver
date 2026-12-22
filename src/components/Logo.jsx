import React from 'react';
import { motion } from 'framer-motion';

/**
 * KAYESH Official Brand Logo Component
 * Renders the refined high-resolution transparent PNG logo (/images/kayesh-logo.png)
 * featuring the uniformed chauffeur wearing a cap gripping the steering wheel,
 * bold KAYESH lettering, and "YOUR DRIVER, ANYTIME." tagline.
 */
export function KayeshMark({ className = 'h-10 w-auto', animated = false }) {
  if (animated) {
    return (
      <motion.img
        src="/images/kayesh-logo.png"
        alt="KAYESH — Your Driver, Anytime."
        width="1204"
        height="655"
        initial={{ opacity: 0, y: 10, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', bounce: 0.12, duration: 0.55 }}
        className={`object-contain select-none ${className}`}
        loading="eager"
        decoding="async"
      />
    );
  }

  return (
    <img
      src="/images/kayesh-logo.png"
      alt="KAYESH — Your Driver, Anytime."
      width="1204"
      height="655"
      className={`object-contain select-none ${className}`}
      loading="eager"
      decoding="async"
    />
  );
}

export default function Logo({
  variant = 'navbar',
  className = '',
  animated = false,
  ...props
}) {
  if (variant === 'navbar') {
    return (
      <div className={`inline-flex items-center ${className}`} {...props}>
        <img
          src="/images/kayesh-logo.png"
          alt="KAYESH — Your Driver, Anytime."
          width="1204"
          height="655"
          className="h-8 sm:h-9 md:h-10 w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
          loading="eager"
          decoding="async"
        />
      </div>
    );
  }

  if (variant === 'hero') {
    return (
      <div className={`inline-flex items-center ${className}`} {...props}>
        <KayeshMark
          animated={animated}
          className="w-[210px] sm:w-[260px] lg:w-[290px] h-auto drop-shadow-[0_10px_24px_rgba(11,22,40,0.12)]"
        />
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div
        className={`inline-flex items-center px-4 py-2.5 rounded-2xl bg-[#F8FAFC] border border-[#F8FAFC]/20 shadow-glass-sm ${className}`}
        {...props}
      >
        <img
          src="/images/kayesh-logo.png"
          alt="KAYESH — Your Driver, Anytime."
          width="1204"
          height="655"
          className="h-12 sm:h-14 w-auto object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  return (
    <img
      src="/images/kayesh-logo.png"
      alt="KAYESH — Your Driver, Anytime."
      width="1204"
      height="655"
      className={`h-10 w-auto object-contain ${className}`}
      loading="lazy"
      decoding="async"
      {...props}
    />
  );
}
