import React, { useState, useEffect, useRef, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Calendar,
  Clock,
  Plus,
  X,
  CheckCircle2,
  ExternalLink,
  ArrowUpDown,
  Crosshair,
  Loader2,
  User,
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import LocationPickerModal from './LocationPickerModal';
import { COMPANY_INFO } from '../data/pricing';
import useLocationSuggestions from '../hooks/useLocationSuggestions';
import LocationSuggestions from './LocationSuggestions';
import {
  openWhatsApp,
  WHATSAPP_TEMPLATES,
  buildGoogleMapsLink,
} from '../utils/whatsapp';

/**
 * KAYESH Booking Card
 * - Crisp Apple-inspired Liquid Glass Pearl surface
 * - Live location-biased autocomplete as you type in From / To
 * - Connected From/To route block with swap action & Map pin picker
 * - Clean Date & Time row with zero duplicate or overflowing native icons
 */
export default function BookingCard({
  className = '',
  initialTripType = 'one-way',
  bookingIntent = null,
  onBooked,
}) {
  const fieldId = useId();
  const [tripType, setTripType] = useState(
    initialTripType === 'city-use' ? 'stay-trip' : initialTripType
  );
  const [customerName, setCustomerName] = useState('');
  const [pickup, setPickup] = useState('Tenkasi');
  const [pickupMeta, setPickupMeta] = useState(null);
  const [destination, setDestination] = useState('');
  const [destinationMeta, setDestinationMeta] = useState(null);
  const [pickerTarget, setPickerTarget] = useState(null);

  // Live typing autocomplete state (location-biased)
  const [activeField, setActiveField] = useState(null); // 'pickup' | 'destination' | null
  const [userCoords, setUserCoords] = useState(null); // { lat, lng }
  const [isLocating, setIsLocating] = useState(false);
  const routeWrapperRef = useRef(null);
  const searchBias = activeField === 'destination'
    ? pickupMeta || userCoords || COMPANY_INFO.defaultCoords
    : userCoords || COMPANY_INFO.defaultCoords;
  const searchQuery = activeField === 'pickup' ? pickup : destination;
  const { suggestions, isSearching, error: searchError, search: searchMore } = useLocationSuggestions(
    searchQuery, searchBias, activeField, activeField === 'destination' ? pickup : ''
  );

  const [stops, setStops] = useState([]);
  const [showAddStop, setShowAddStop] = useState(false);
  const [stopInput, setStopInput] = useState('');
  const [selectedServiceBadge, setSelectedServiceBadge] = useState('');
  const [isHighlighted, setIsHighlighted] = useState(false);

  const formatISO = (d) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const todayStr = formatISO(new Date());
  const [date, setDate] = useState(todayStr);
  const [toDate, setToDate] = useState(todayStr);
  const [time, setTime] = useState('10:30');

  // Close autocomplete when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (routeWrapperRef.current && !routeWrapperRef.current.contains(e.target)) {
        setActiveField(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveField(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Silently check if browser already granted geolocation permission (no prompt popup on load)
  useEffect(() => {
    if (typeof navigator === 'undefined' || !navigator.permissions || !navigator.geolocation) {
      return;
    }
    navigator.permissions
      .query({ name: 'geolocation' })
      .then((status) => {
        if (status.state === 'granted') {
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              setUserCoords({
                lat: pos.coords.latitude,
                lng: pos.coords.longitude,
              });
            },
            () => {},
            { enableHighAccuracy: false, timeout: 6000, maximumAge: 300000 }
          );
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (bookingIntent && bookingIntent.timestamp) {
      if (bookingIntent.tripType) setTripType(bookingIntent.tripType);
      if (typeof bookingIntent.destination !== 'undefined') {
        setDestination(bookingIntent.destination);
        setDestinationMeta(bookingIntent.destinationMeta || null);
      }
      if (bookingIntent.pickup) {
        setPickup(bookingIntent.pickup);
        if (bookingIntent.pickupMeta) setPickupMeta(bookingIntent.pickupMeta);
      }
      if (bookingIntent.serviceTitle) {
        setSelectedServiceBadge(bookingIntent.serviceTitle);
      }

      setIsHighlighted(true);
      const timer = setTimeout(() => setIsHighlighted(false), 1800);
      return () => clearTimeout(timer);
    }
  }, [bookingIntent]);

  // Explicit "Use my location" trigger inside the suggestion dropdown
  const handleUseMyLocation = async () => {
    if (!navigator.geolocation || !activeField) return;
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setUserCoords({ lat, lng });

        let formatted = `Current Location (${lat.toFixed(5)}, ${lng.toFixed(5)})`;
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=en`
          );
          if (res.ok) {
            const data = await res.json();
            if (data?.display_name) formatted = data.display_name;
          }
        } catch {
          // keep fallback coordinates string
        }

        const meta = {
          address: formatted,
          lat,
          lng,
          googleMapsLink: buildGoogleMapsLink(lat, lng),
        };

        if (activeField === 'pickup') {
          setPickup(formatted);
          setPickupMeta(meta);
        } else {
          setDestination(formatted);
          setDestinationMeta(meta);
        }

        setIsLocating(false);
        setActiveField(null);
      },
      () => {
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 9000, maximumAge: 60000 }
    );
  };

  const handleSelectSuggestion = (item) => {
    const meta = {
      address: item.address,
      lat: item.lat,
      lng: item.lng,
      googleMapsLink: buildGoogleMapsLink(item.lat, item.lng),
    };

    if (activeField === 'pickup') {
      setPickup(item.label);
      setPickupMeta(meta);
    } else if (activeField === 'destination') {
      setDestination(item.label);
      setDestinationMeta(meta);
    }

    setActiveField(null);
  };

  const formatDateDisplay = (isoStr) => {
    const parsed = new Date(isoStr + 'T00:00:00');
    return isNaN(parsed.getTime())
      ? isoStr
      : parsed.toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        });
  };

  const dateDisplay = formatDateDisplay(date);
  const toDateDisplay = formatDateDisplay(toDate);

  const formatTimeDisplay = (time24) => {
    if (!time24) return '10:30 AM';
    const [h, m] = time24.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hour12 = h % 12 || 12;
    return `${hour12}:${String(m).padStart(2, '0')} ${ampm}`;
  };

  const handleSwapLocations = () => {
    const prevPickup = pickup;
    const prevPickupMeta = pickupMeta;
    setPickup(destination || 'Tenkasi');
    setPickupMeta(destinationMeta);
    setDestination(prevPickup);
    setDestinationMeta(prevPickupMeta);
  };

  const handleAddStop = () => {
    if (stopInput.trim()) {
      setStops([...stops, stopInput.trim()]);
      setStopInput('');
      setShowAddStop(false);
    }
  };

  const handleRemoveStop = (index) => {
    setStops(stops.filter((_, i) => i !== index));
  };

  const handleLocationConfirm = (locationData) => {
    if (pickerTarget === 'pickup') {
      setPickup(locationData.address);
      setPickupMeta(locationData);
    } else if (pickerTarget === 'destination') {
      setDestination(locationData.address);
      setDestinationMeta(locationData);
    }
    setPickerTarget(null);
  };

  const handleSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();

    const tripTypeNames = {
      'one-way': 'One Way Drop',
      'round-trip': 'Round Trip',
      'stay-trip': 'Stay Trip',
    };

    const message = WHATSAPP_TEMPLATES.BOOKING_REQUEST({
      customerName: customerName.trim(),
      serviceTitle: selectedServiceBadge || 'Acting Driver Booking',
      tripTypeName: tripTypeNames[tripType] || 'One Way Drop',
      pickup: pickup || 'Tenkasi',
      pickupMeta,
      destination: destination || '[To Be Confirmed]',
      destinationMeta,
      date: dateDisplay,
      toDate: tripType === 'stay-trip' ? toDateDisplay : '',
      time: formatTimeDisplay(time),
      stops,
    });

    openWhatsApp(message);
    if (onBooked) onBooked();
  };

  return (
    <>
      <div
        className={`relative rounded-[28px] p-4 sm:p-6 bg-[#F8FAFC]/90 backdrop-blur-2xl backdrop-saturate-[190%] border max-w-md sm:max-w-lg mx-auto w-full transition-all duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_20px_50px_-16px_rgba(11,22,40,0.16)] ${
          isHighlighted
            ? 'border-[#10B981] ring-2 ring-[#10B981]/30'
            : 'border-[#0B1628]/10'
        } ${className}`}
      >
        {/* Active Service Badge */}
        {selectedServiceBadge && (
          <div className="mb-3.5 py-2 px-3 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/25 text-[#0B1628] text-xs font-bold flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 truncate">
              <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
              <span className="truncate">
                <strong className="font-extrabold">{selectedServiceBadge}</strong>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedServiceBadge('')}
              className="text-[#0B1628]/70 hover:text-[#0B1628] p-0.5 shrink-0"
              aria-label="Clear selected service"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Segmented Trip Type Switcher */}
        <div className="bg-[#0B1628]/[0.05] p-1 rounded-2xl grid grid-cols-3 gap-0.5 mb-4 border border-[#0B1628]/[0.06]">
          {[
            { id: 'one-way', label: 'One Way Drop' },
            { id: 'round-trip', label: 'Round Trip' },
            { id: 'stay-trip', label: 'Stay Trip' },
          ].map((tab) => {
            const active = tripType === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTripType(tab.id)}
                className={`relative py-2 rounded-xl text-xs font-extrabold transition-colors ${
                  active ? 'text-[#F8FAFC]' : 'text-[#0B1628]/75 hover:text-[#0B1628]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="bookingTripPill"
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.35 }}
                    className="absolute inset-0 rounded-xl bg-[#0B1628] shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Customer Name Input */}
          <label
            htmlFor={`${fieldId}-name`}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-2xl bg-white/90 border border-[#0B1628]/10 shadow-[0_2px_10px_-4px_rgba(11,22,40,0.06)] focus-within:border-[#10B981] transition-colors"
          >
            <User className="w-4 h-4 text-[#10B981] shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0B1628]/70 leading-none mb-1">
                Name
              </span>
              <input
                type="text"
                id={`${fieldId}-name`}
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter your name"
                autoComplete="name"
                required
                className="w-full bg-transparent text-sm font-bold text-[#0B1628] placeholder-[#0B1628]/40 focus:outline-none"
              />
            </div>
          </label>

          {/* Unified Connected Route Block + Inline Location Recommendations */}
          <div ref={routeWrapperRef} className="relative" onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setActiveField(null);
          }}>
            <div className="relative rounded-2xl bg-white/90 border border-[#0B1628]/10 shadow-[0_2px_10px_-4px_rgba(11,22,40,0.06)]">
              {/* Vertical subtle route line */}
              <span
                aria-hidden="true"
                className="absolute left-[22px] top-[32px] bottom-[32px] w-px bg-[#0B1628]/15"
              />

              {/* FROM */}
              <div className="relative flex items-center gap-3 px-3.5 py-2.5 border-b border-[#0B1628]/[0.07]">
                <span className="relative z-10 w-3 h-3 rounded-full bg-[#10B981] ring-4 ring-[#10B981]/15 shrink-0" />
                <div className="flex-1 min-w-0">
                  <label htmlFor={`${fieldId}-pickup`} className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0B1628]/70 leading-none mb-1">
                    From
                  </label>
                  <input
                    type="text"
                    id={`${fieldId}-pickup`}
                    aria-expanded={activeField === 'pickup'}
                    aria-controls={activeField === 'pickup' ? `${fieldId}-suggestions` : undefined}
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowDown') {
                        event.preventDefault();
                        setActiveField('pickup');
                        requestAnimationFrame(() => routeWrapperRef.current?.querySelector('ul button')?.focus());
                      } else if (event.key === 'Enter' && activeField) {
                        event.preventDefault();
                        searchMore();
                      }
                    }}
                    value={pickup}
                    onFocus={() => setActiveField('pickup')}
                    onChange={(e) => {
                      setPickup(e.target.value);
                      setPickupMeta(null);
                      setActiveField('pickup');
                    }}
                    placeholder="Pickup location"
                    autoComplete="off"
                    required
                    className="w-full bg-transparent text-sm font-bold text-[#0B1628] placeholder-[#0B1628]/35 focus:outline-none truncate"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveField(null);
                    setPickerTarget('pickup');
                  }}
                  className="btn-press w-9 h-9 rounded-xl bg-[#0B1628]/[0.05] hover:bg-[#10B981]/15 text-[#0B1628]/70 hover:text-[#10B981] flex items-center justify-center shrink-0 transition-colors"
                  title="Pick pickup on map"
                  aria-label="Pick pickup on map"
                >
                  <MapPin className="w-4 h-4" />
                </button>

                {/* Suggestions directly below FROM typing box */}
                <AnimatePresence>
                  {activeField === 'pickup' && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      id={`${fieldId}-suggestions`}
                      className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl bg-white border border-[#0B1628]/15 shadow-[0_24px_56px_-12px_rgba(11,22,40,0.28)] max-h-[60dvh] overflow-y-auto"
                    >
                      <div className="px-3.5 py-2 border-b border-[#0B1628]/8 flex items-center justify-between gap-2 bg-[#F8FAFC]">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0B1628]/70 flex items-center gap-1.5">
                          {isSearching && <Loader2 className="w-3 h-3 animate-spin text-[#10B981]" />}
                          <span>{userCoords ? 'Near you · From' : 'Near Tenkasi · From'}</span>
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              handleUseMyLocation();
                            }}
                            disabled={isLocating}
                            className="text-[11px] font-extrabold text-[#10B981] hover:underline inline-flex items-center gap-1 disabled:opacity-60"
                          >
                            {isLocating ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                              <Crosshair className="w-3 h-3" />
                            )}
                            <span>{isLocating ? 'Locating…' : 'Use my location'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveField(null);
                            }}
                            className="w-6 h-6 rounded-full bg-[#0B1628]/[0.06] hover:bg-[#0B1628]/15 text-[#0B1628]/75 hover:text-[#0B1628] flex items-center justify-center transition-colors"
                            aria-label="Close suggestions"
                            title="Close suggestions"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <LocationSuggestions
                        suggestions={suggestions} query={searchQuery}
                        isSearching={isSearching} error={searchError}
                        onSearch={searchMore} onSelect={handleSelectSuggestion}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Swap button */}
              <button
                type="button"
                onClick={handleSwapLocations}
                className="btn-press absolute right-14 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-[#F8FAFC] border border-[#0B1628]/12 text-[#0B1628]/75 hover:text-[#0B1628] flex items-center justify-center shadow-sm"
                title="Swap locations"
                aria-label="Swap pickup and destination"
              >
                <ArrowUpDown className="w-3.5 h-3.5" />
              </button>

              {/* TO */}
              <div className="relative flex items-center gap-3 px-3.5 py-2.5">
                <span className="relative z-10 w-3 h-3 rounded-[3px] bg-[#0B1628] shrink-0" />
                <div className="flex-1 min-w-0">
                  <label htmlFor={`${fieldId}-destination`} className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0B1628]/70 leading-none mb-1">
                    To
                  </label>
                  <input
                    type="text"
                    id={`${fieldId}-destination`}
                    aria-expanded={activeField === 'destination'}
                    aria-controls={activeField === 'destination' ? `${fieldId}-suggestions` : undefined}
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowDown') {
                        event.preventDefault();
                        setActiveField('destination');
                        requestAnimationFrame(() => routeWrapperRef.current?.querySelector('ul button')?.focus());
                      } else if (event.key === 'Enter' && activeField) {
                        event.preventDefault();
                        searchMore();
                      }
                    }}
                    value={destination}
                    onFocus={() => setActiveField('destination')}
                    onChange={(e) => {
                      setDestination(e.target.value);
                      setDestinationMeta(null);
                      setActiveField('destination');
                    }}
                    placeholder="Destination"
                    autoComplete="off"
                    required
                    className="w-full bg-transparent text-sm font-bold text-[#0B1628] placeholder-[#0B1628]/35 focus:outline-none truncate"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveField(null);
                    setPickerTarget('destination');
                  }}
                  className="btn-press w-9 h-9 rounded-xl bg-[#0B1628]/[0.05] hover:bg-[#10B981]/15 text-[#0B1628]/70 hover:text-[#10B981] flex items-center justify-center shrink-0 transition-colors"
                  title="Pick destination on map"
                  aria-label="Pick destination on map"
                >
                  <MapPin className="w-4 h-4" />
                </button>

                {/* Suggestions directly below TO typing box */}
                <AnimatePresence>
                  {activeField === 'destination' && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      id={`${fieldId}-suggestions`}
                      className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl bg-white border border-[#0B1628]/15 shadow-[0_24px_56px_-12px_rgba(11,22,40,0.28)] max-h-[60dvh] overflow-y-auto"
                    >
                      <div className="px-3.5 py-2 border-b border-[#0B1628]/8 flex items-center justify-between gap-2 bg-[#F8FAFC]">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0B1628]/70 flex items-center gap-1.5">
                          {isSearching && <Loader2 className="w-3 h-3 animate-spin text-[#10B981]" />}
                          <span>{userCoords ? 'Near you · To' : 'Near Tenkasi · To'}</span>
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              handleUseMyLocation();
                            }}
                            disabled={isLocating}
                            className="text-[11px] font-extrabold text-[#10B981] hover:underline inline-flex items-center gap-1 disabled:opacity-60"
                          >
                            {isLocating ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                              <Crosshair className="w-3 h-3" />
                            )}
                            <span>{isLocating ? 'Locating…' : 'Use my location'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveField(null);
                            }}
                            className="w-6 h-6 rounded-full bg-[#0B1628]/[0.06] hover:bg-[#0B1628]/15 text-[#0B1628]/75 hover:text-[#0B1628] flex items-center justify-center transition-colors"
                            aria-label="Close suggestions"
                            title="Close suggestions"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <LocationSuggestions
                        suggestions={suggestions} query={searchQuery}
                        isSearching={isSearching} error={searchError}
                        onSearch={searchMore} onSelect={handleSelectSuggestion}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Pinned Coordinates Feedback (only appears when confirmed on map or suggestion selected) */}
          {(pickupMeta || destinationMeta) && (
            <div className="flex flex-wrap gap-2 px-1">
              {pickupMeta && (
                <a
                  href={pickupMeta.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#10B981]/10 border border-[#10B981]/25 text-[11px] font-bold text-[#0B1628] hover:bg-[#10B981]/20"
                >
                  <MapPin className="w-3 h-3 text-[#10B981]" />
                  <span>From pinned</span>
                  <ExternalLink className="w-2.5 h-2.5 text-[#10B981]" />
                </a>
              )}
              {destinationMeta && (
                <a
                  href={destinationMeta.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0B1628]/[0.06] border border-[#0B1628]/12 text-[11px] font-bold text-[#0B1628] hover:bg-[#0B1628]/10"
                >
                  <MapPin className="w-3 h-3 text-[#0B1628]" />
                  <span>To pinned</span>
                  <ExternalLink className="w-2.5 h-2.5 text-[#0B1628]/75" />
                </a>
              )}
            </div>
          )}

          {/* Intermediate Stops */}
          {(stops.length > 0 || showAddStop) && (
            <div className="space-y-2">
              {stops.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {stops.map((stop, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center gap-1.5 bg-[#0B1628]/[0.06] border border-[#0B1628]/10 text-xs font-bold px-2.5 py-1 rounded-full text-[#0B1628]"
                    >
                      <span>{stop}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveStop(sIdx)}
                        className="text-[#0B1628]/70 hover:text-[#0B1628]"
                        aria-label={`Remove stop ${stop}`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {showAddStop && (
                <div className="flex items-center gap-2 bg-white/90 p-1.5 rounded-2xl border border-[#0B1628]/12">
                  <input
                    type="text"
                    value={stopInput}
                    onChange={(e) => setStopInput(e.target.value)}
                    placeholder="Add stop (e.g. Courtallam)"
                    className="flex-1 bg-transparent text-[#0B1628] placeholder-[#0B1628]/40 text-xs px-3 py-1.5 focus:outline-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddStop();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleAddStop}
                    className="btn-press px-3 py-1.5 rounded-xl bg-[#0B1628] text-[#F8FAFC] text-xs font-extrabold"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddStop(false)}
                    className="px-2 py-1.5 text-[#0B1628]/70 hover:text-[#0B1628] text-xs"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Clean Date & Time Row (shows From Date + To Date when Stay Trip is selected) */}
          <div className={`grid gap-2.5 ${tripType === 'stay-trip' ? 'grid-cols-2' : 'grid-cols-2'}`}>
            <label className="relative flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/90 border border-[#0B1628]/10 shadow-[0_2px_10px_-4px_rgba(11,22,40,0.06)] cursor-pointer focus-within:border-[#10B981] transition-colors overflow-hidden">
              <Calendar className="w-4 h-4 text-[#0B1628]/70 shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0B1628]/70 leading-none mb-1">
                  {tripType === 'stay-trip' ? 'From Date' : 'Date'}
                </span>
                <input
                  type="date"
                  value={date}
                  min={todayStr}
                  onChange={(e) => {
                    const next = e.target.value;
                    setDate(next);
                    if (toDate < next) setToDate(next);
                  }}
                  onClick={(e) => {
                    try {
                      if (typeof e.currentTarget.showPicker === 'function') {
                        e.currentTarget.showPicker();
                      }
                    } catch {
                      // fallback
                    }
                  }}
                  style={{ colorScheme: 'light' }}
                  className="clean-picker w-full bg-transparent text-xs sm:text-sm font-extrabold text-[#0B1628] focus:outline-none cursor-pointer"
                />
              </div>
            </label>

            {tripType === 'stay-trip' ? (
              <label className="relative flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/90 border border-[#0B1628]/10 shadow-[0_2px_10px_-4px_rgba(11,22,40,0.06)] cursor-pointer focus-within:border-[#10B981] transition-colors overflow-hidden">
                <Calendar className="w-4 h-4 text-[#10B981] shrink-0" />
                <div className="min-w-0 flex-1">
                  <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0B1628]/70 leading-none mb-1">
                    To Date
                  </span>
                  <input
                    type="date"
                    value={toDate}
                    min={date || todayStr}
                    onChange={(e) => setToDate(e.target.value)}
                    onClick={(e) => {
                      try {
                        if (typeof e.currentTarget.showPicker === 'function') {
                          e.currentTarget.showPicker();
                        }
                      } catch {
                        // fallback
                      }
                    }}
                    style={{ colorScheme: 'light' }}
                    className="clean-picker w-full bg-transparent text-xs sm:text-sm font-extrabold text-[#0B1628] focus:outline-none cursor-pointer"
                  />
                </div>
              </label>
            ) : (
              <label className="relative flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/90 border border-[#0B1628]/10 shadow-[0_2px_10px_-4px_rgba(11,22,40,0.06)] cursor-pointer focus-within:border-[#10B981] transition-colors overflow-hidden">
                <Clock className="w-4 h-4 text-[#0B1628]/70 shrink-0" />
                <div className="min-w-0 flex-1">
                  <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0B1628]/70 leading-none mb-1">
                    Time
                  </span>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    onClick={(e) => {
                      try {
                        if (typeof e.currentTarget.showPicker === 'function') {
                          e.currentTarget.showPicker();
                        }
                      } catch {
                        // fallback
                      }
                    }}
                    style={{ colorScheme: 'light' }}
                    className="clean-picker w-full bg-transparent text-xs sm:text-sm font-extrabold text-[#0B1628] focus:outline-none cursor-pointer"
                  />
                </div>
              </label>
            )}
          </div>

          {tripType === 'stay-trip' && (
            <label className="relative flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/90 border border-[#0B1628]/10 shadow-[0_2px_10px_-4px_rgba(11,22,40,0.06)] cursor-pointer focus-within:border-[#10B981] transition-colors overflow-hidden">
              <Clock className="w-4 h-4 text-[#0B1628]/70 shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0B1628]/70 leading-none mb-1">
                  Pickup Time
                </span>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  onClick={(e) => {
                    try {
                      if (typeof e.currentTarget.showPicker === 'function') {
                        e.currentTarget.showPicker();
                      }
                    } catch {
                      // fallback
                    }
                  }}
                  style={{ colorScheme: 'light' }}
                  className="clean-picker w-full bg-transparent text-xs sm:text-sm font-extrabold text-[#0B1628] focus:outline-none cursor-pointer"
                />
              </div>
            </label>
          )}

          {/* Subtle Add Stop Link */}
          {!showAddStop && (
            <div className="flex justify-start px-1">
              <button
                type="button"
                onClick={() => setShowAddStop(true)}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0B1628]/70 hover:text-[#0B1628] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add a stop</span>
              </button>
            </div>
          )}

          {/* Primary Submit CTA */}
          <button
            type="submit"
            className="btn-press btn-emerald w-full h-12 sm:h-13 px-6 rounded-2xl text-sm sm:text-base flex items-center justify-center gap-2.5"
          >
            <WhatsAppIcon className="w-5 h-5 text-[#0B1628]" />
            <span>Book on WhatsApp</span>
          </button>

          <p className="text-[11px] text-center text-[#0B1628]/70">
            Review your trip details in WhatsApp, then tap Send to request your booking with {COMPANY_INFO.name}. Any selected map pins are included.
          </p>
        </form>
      </div>

      <LocationPickerModal
        isOpen={Boolean(pickerTarget)}
        onClose={() => setPickerTarget(null)}
        onConfirm={handleLocationConfirm}
        fieldLabel={pickerTarget === 'destination' ? 'Destination' : 'Pickup Location'}
        initialLocation={pickerTarget === 'destination' ? destinationMeta : pickupMeta}
      />
    </>
  );
}
