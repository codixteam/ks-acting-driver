import React, { useEffect, useRef, useState, useCallback } from 'react';

/**
 * MobileAutoCarousel (Center-Focused)
 * - Mobile (< md): Active card sits dead-center with subtle peek of adjacent cards,
 *   gentle scale/opacity focus, smooth auto-scroll, and snap-center alignment.
 * - Desktop (md+): Standard responsive CSS grid.
 */
export default function MobileAutoCarousel({
  children,
  gridClassName = 'md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-5',
  cardWidthClass = 'w-[80vw] max-w-[310px]',
  intervalMs = 3800,
  ariaLabel = 'Scrollable cards',
}) {
  const items = React.Children.toArray(children);
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isPausedRef = useRef(false);
  const resumeTimerRef = useRef(null);

  const isMobileViewport = () =>
    typeof window !== 'undefined' && window.innerWidth < 768;

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scrollToIndex = useCallback((idx, behavior = 'smooth') => {
    const el = trackRef.current;
    if (!el || !el.children[idx]) return;
    const child = el.children[idx];
    const targetLeft =
      child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2;
    el.scrollTo({
      left: Math.max(0, targetLeft),
      behavior,
    });
    setActiveIndex(idx);
  }, []);

  // Ensure initial active card is centered on mobile mount
  useEffect(() => {
    if (isMobileViewport()) {
      const t = setTimeout(() => scrollToIndex(0, 'auto'), 50);
      return () => clearTimeout(t);
    }
  }, [scrollToIndex]);

  // Track whichever card is closest to the horizontal center
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const handleScroll = () => {
      if (!isMobileViewport()) return;
      const viewportCenter = el.scrollLeft + el.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;

      Array.from(el.children).forEach((child, idx) => {
        const childCenter = child.offsetLeft + child.offsetWidth / 2;
        const dist = Math.abs(childCenter - viewportCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  // Gentle auto-scroll on mobile only
  useEffect(() => {
    if (items.length <= 1 || prefersReducedMotion()) return;

    const timer = setInterval(() => {
      if (!isMobileViewport() || isPausedRef.current) return;
      setActiveIndex((prev) => {
        const next = (prev + 1) % items.length;
        scrollToIndex(next, 'smooth');
        return next;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [items.length, intervalMs, scrollToIndex]);

  const pauseTemporarily = (delay = 6000) => {
    isPausedRef.current = true;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      isPausedRef.current = false;
    }, delay);
  };

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  return (
    <div className="relative">
      <div
        ref={trackRef}
        role="region"
        aria-label={ariaLabel}
        onTouchStart={() => {
          isPausedRef.current = true;
          if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
        }}
        onTouchEnd={() => pauseTemporarily(6000)}
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => pauseTemporarily(2500)}
        onFocusCapture={() => {
          isPausedRef.current = true;
        }}
        onBlurCapture={() => pauseTemporarily(4000)}
        className={`flex items-stretch overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 -mx-4 px-[10vw] gap-3 md:mx-0 md:px-0 md:pb-0 md:overflow-visible no-scrollbar ${gridClassName}`}
      >
        {items.map((child, idx) => {
          const isActive = activeIndex === idx;
          return (
            <div
              key={child.key ?? idx}
              className={`snap-center shrink-0 ${cardWidthClass} md:w-auto md:max-w-none md:shrink flex flex-col transition-all duration-300 ease-out md:scale-100 md:opacity-100 ${
                isActive
                  ? 'scale-100 opacity-100'
                  : 'scale-[0.94] opacity-70'
              }`}
            >
              {child}
            </div>
          );
        })}
      </div>

      {/* Mobile Pagination Dots */}
      {items.length > 1 && (
        <div
          className="flex md:hidden items-center justify-center gap-1.5 mt-3.5"
          aria-label="Slide pagination"
        >
          {items.map((_, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  pauseTemporarily(7000);
                  scrollToIndex(idx, 'smooth');
                }}
                aria-label={`Go to card ${idx + 1}`}
                aria-current={isActive ? 'true' : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-6 bg-[#10B981]'
                    : 'w-1.5 bg-[#0B1628]/20'
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
