import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Volume2,
  VolumeX,
  ArrowRight,
  Phone,
  ShieldCheck,
  Car,
  Navigation,
  Clock,
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { COMPANY_INFO } from '../data/pricing';
import { openWhatsApp, WHATSAPP_TEMPLATES } from '../utils/whatsapp';

const TYPED_PHRASES = [
  'Safely driven.',
  'Always on time.',
  'Ready anytime.',
  'Trusted drivers.',
];

export default function Hero({ onOpenBooking }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState(TYPED_PHRASES[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const currentPhrase = TYPED_PHRASES[phraseIndex];
    let timeout;

    if (!isDeleting && typedText === currentPhrase) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % TYPED_PHRASES.length);
    } else {
      const speed = isDeleting ? 36 : 68;
      timeout = setTimeout(() => {
        setTypedText(
          isDeleting
            ? currentPhrase.slice(0, typedText.length - 1)
            : currentPhrase.slice(0, typedText.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, phraseIndex]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.muted = isMuted;
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          videoRef.current.muted = true;
          setIsMuted(true);
          videoRef.current.play().then(() => setIsPlaying(true));
        });
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const pillars = [
    { icon: ShieldCheck, label: 'Verified Chauffeurs', detail: 'Background checked' },
    { icon: Car, label: 'Your Own Vehicle', detail: 'Manual & automatic' },
    { icon: Navigation, label: 'Exact Map Pickup', detail: 'Live GPS pin' },
    { icon: Clock, label: 'Flexible Duty', detail: 'Local & outstation' },
  ];

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#F8FAFC] pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-12 lg:pb-14 border-b border-[#0B1628]/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Clean Editorial Typography */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
            className="lg:col-span-6 text-left"
          >
            {/* Blinking Highlight Badge */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3.5 sm:mb-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10B981]/12 border border-[#10B981]/40 shadow-[0_4px_16px_-6px_rgba(16,185,129,0.45)]"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-80" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]" />
              </span>
              <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.06em] text-[#0B1628] animate-pulse">
                200+ Verified Drivers &bull; Entire Tenkasi District
              </span>
            </motion.div>

            {/* Plain Uppercase Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#0B1628]/70 mb-4 sm:mb-5"
            >
              Professional Acting Driver Service
            </motion.p>

            {/* Stacked Headline with Single-Line Auto-Typing Emerald Green Highlight */}
            <h1 className="text-[2.35rem] sm:text-5xl xl:text-[3.85rem] font-extrabold text-[#0B1628] tracking-[-0.035em] leading-[1.08]">
              <span className="block">Your car.</span>
              <span className="block min-h-[1.15em] whitespace-nowrap text-[#10B981]">
                {typedText}
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.85, repeat: Infinity, ease: 'steps(2)' }}
                  className="inline-block w-[3px] h-[0.86em] bg-[#10B981] ml-1 align-[-0.06em] rounded-full"
                />
              </span>
            </h1>

            {/* Subtle Tamil Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm sm:text-base font-bold text-[#0B1628]/70 font-tamil mt-4 sm:mt-5"
            >
              {COMPANY_INFO.taglineTamil}
            </motion.p>

            {/* Clean Editorial Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm sm:text-[15px] text-[#0B1628]/75 leading-relaxed mt-3.5 max-w-lg"
            >
              From everyday errands to outstation journeys, enjoy the comfort of your own car with a professional driver.
            </motion.p>

            {/* Minimal Action Row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="btn-press btn-emerald h-12 px-6 rounded-full text-sm inline-flex items-center gap-2"
              >
                <span>Book a Driver</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => openWhatsApp(WHATSAPP_TEMPLATES.GENERAL_INQUIRY())}
                className="btn-press h-12 px-5 rounded-full bg-white/85 hover:bg-white border border-[#0B1628]/12 text-[#0B1628] text-sm font-extrabold inline-flex items-center gap-2 shadow-[0_2px_10px_-4px_rgba(11,22,40,0.08)]"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#10B981]" />
                <span>WhatsApp</span>
              </button>

              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="btn-press tariff-shine phone-highlight-anim h-12 px-4 rounded-full bg-[#10B981]/12 hover:bg-[#10B981]/20 border border-[#10B981]/45 inline-flex items-center gap-2 text-sm font-extrabold text-[#10B981] transition-colors"
              >
                <motion.span
                  animate={{ rotate: [0, -14, 14, -10, 10, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
                  className="inline-flex shrink-0"
                >
                  <Phone className="w-4 h-4" />
                </motion.span>
                <span>{COMPANY_INFO.phoneFormatted}</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Precision Showcase Frame (Paused & Muted by Default) */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.55, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div
              onClick={togglePlay}
              role="button"
              tabIndex={0}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  togglePlay();
                }
              }}
              className="relative rounded-[28px] bg-[#0B1628] p-1.5 sm:p-2 shadow-[0_32px_70px_-20px_rgba(11,22,40,0.32)] ring-1 ring-[#0B1628]/10 cursor-pointer group select-none"
            >
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-[#0B1628] rounded-[22px] overflow-hidden">
                <video
                  ref={videoRef}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  poster="/images/ks-hero-poster.jpg"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
                >
                  <source src="/videos/ks-hero-video.mp4" type="video/mp4" />
                  Your browser does not support HTML5 video.
                </video>

                {!isPlaying && (
                  <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#0B1628]/25 backdrop-blur-[1.5px] transition-opacity duration-200">
                    <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-[#10B981] text-[#0B1628] shadow-[0_16px_40px_-8px_rgba(11,22,40,0.5)] flex items-center justify-center border-2 border-[#F8FAFC]/85 group-hover:scale-105 active:scale-95 transition-transform">
                      <Play className="w-7 h-7 fill-[#0B1628] ml-1" />
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={toggleMute}
                  className="btn-press absolute bottom-3 right-3 z-30 w-10 h-10 rounded-full liquid-glass-dark text-[#F8FAFC] flex items-center justify-center"
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4 text-[#F8FAFC]/85" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-[#10B981]" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean Hairline Trust Strip */}
        <div className="mt-10 sm:mt-14 pt-6 sm:pt-7 border-t border-[#0B1628]/10 grid grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-4 lg:divide-x lg:divide-[#0B1628]/10">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`flex items-center gap-3 ${idx > 0 ? 'lg:pl-6' : ''}`}
              >
                <Icon className="w-5 h-5 text-[#0B1628]/70 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-extrabold text-[#0B1628] truncate">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-[#0B1628]/70 truncate">
                    {item.detail}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
