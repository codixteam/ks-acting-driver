import React, { useEffect, useRef, useState, useCallback } from 'react';

/**
 * MobileAutoCarousel (Seamless Infinite Loop + Center-Focused)
 * - Mobile (< md): Clones slides into 3 seamless sets so auto-scroll and manual
 *   swiping loop continuously forward or backward with zero jarring snap-back.
 * - Desktop (md+): Standard responsive CSS grid (single set, no clones).
 */
export default function MobileAutoCarousel({
  children,
  gridClassName = 'md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-5',
  cardWidthClass = 'w-[80vw] max-w-[310px]',
  intervalMs = 3400,
  ariaLabel = 'Scrollable cards',
}) {
  const items = React.Children.toArray(children);
  const count = items.length;
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0); // 0 .. count - 1
  const rawIndexRef = useRef(count); // tracks middle copy index (count .. 2*count - 1)
  const isPausedRef = useRef(false);
  const resumeTimerRef = useRef(null);
  const settleTimerRef = useRef(null);

  const isMobileViewport = () =>
    typeof window !== 'undefined' && window.innerWidth < 768;

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const centerChildAt = useCallback((domIndex, behavior = 'smooth') => {
    const el = trackRef.current;
    if (!el || !el.children[domIndex]) return;
    const child = el.children[domIndex];
    const targetLeft =
      child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2;
    el.scrollTo({
      left: Math.max(0, targetLeft),
      behavior,
    });
    rawIndexRef.current = domIndex;
  }, []);

  // Start centered on the first card of the middle set on mobile
  useEffect(() => {
    if (count <= 1) return;
    if (isMobileViewport()) {
      const t = setTimeout(() => {
        centerChildAt(count, 'auto');
        setActiveIndex(0);
      }, 60);
      return () => clearTimeout(t);
    }
  }, [count, centerChildAt]);

  // Track center card & silently recenter into middle copy when scroll settles
  useEffect(() => {
    const el = trackRef.current;
    if (!el || count <= 1) return;

    const handleScroll = () => {
      if (!isMobileViewport()) return;
      const viewportCenter = el.scrollLeft + el.clientWidth / 2;
      let closestDomIdx = count;
      let minDist = Infinity;

      Array.from(el.children).forEach((child, idx) => {
        const childCenter = child.offsetLeft + child.offsetWidth / 2;
        const dist = Math.abs(childCenter - viewportCenter);
        if (dist < minDist) {
          minDist = dist;
          closestDomIdx = idx;
        }
      });

      rawIndexRef.current = closestDomIdx;
      const logicalIdx = ((closestDomIdx % count) + count) % count;
      setActiveIndex(logicalIdx);

      // After smooth scroll settles, silently jump to equivalent card in middle set
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
      settleTimerRef.current = setTimeout(() => {
        if (!isMobileViewport()) return;
        const currentDom = rawIndexRef.current;
        if (currentDom < count || currentDom >= count * 2) {
          const middleDom = count + (((currentDom % count) + count) % count);
          centerChildAt(middleDom, 'auto');
        }
      }, 220);
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', handleScroll);
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
    };
  }, [count, centerChildAt]);

  // Endless forward auto-scroll on mobile
  useEffect(() => {
    if (count <= 1 || prefersReducedMotion()) return;

    const timer = setInterval(() => {
      if (!isMobileViewport() || isPausedRef.current) return;
      const nextDom = rawIndexRef.current + 1;
      centerChildAt(nextDom, 'smooth');
    }, intervalMs);

    return () => clearInterval(timer);
  }, [count, intervalMs, centerChildAt]);

  const pauseTemporarily = (delay = 5000) => {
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

  // 3 copies for mobile infinite loop; clones hidden on md+ so desktop grid shows 1 set
  const loopedEntries =
    count > 1
      ? [
          ...items.map((child, i) => ({ child, logicalIdx: i, copy: 0 })),
          ...items.map((child, i) => ({ child, logicalIdx: i, copy: 1 })),
          ...items.map((child, i) => ({ child, logicalIdx: i, copy: 2 })),
        ]
      : items.map((child, i) => ({ child, logicalIdx: i, copy: 1 }));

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
        onTouchEnd={() => pauseTemporarily(5000)}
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
        {loopedEntries.map(({ child, logicalIdx, copy }) => {
          const isActive = activeIndex === logicalIdx;
          const isClone = copy !== 1;
          return (
            <div
              key={`${copy}-${child.key ?? logicalIdx}`}
              aria-hidden={isClone ? 'true' : undefined}
              className={`${isClone ? 'md:hidden' : ''} snap-center shrink-0 ${cardWidthClass} md:w-auto md:max-w-none md:shrink flex flex-col transition-all duration-300 ease-out md:scale-100 md:opacity-100 ${
                isActive ? 'scale-100 opacity-100' : 'scale-[0.94] opacity-70'
              }`}
            >
              {child}
            </div>
          );
        })}
      </div>

      {/* Mobile Pagination Dots */}
      {count > 1 && (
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
                  pauseTemporarily(6000);
                  centerChildAt(count + idx, 'smooth');
                }}
                aria-label={`Go to card ${idx + 1}`}
                aria-current={isActive ? 'true' : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isActive ? 'w-6 bg-[#10B981]' : 'w-1.5 bg-[#0B1628]/20'
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
