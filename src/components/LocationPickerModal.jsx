import React, { useEffect, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Search,
  Crosshair,
  MapPin,
  X,
  Check,
  Loader2,
  ExternalLink,
  Navigation,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/pricing';
import { QUICK_LOCATIONS } from '../data/routes';
import { buildGoogleMapsLink } from '../utils/whatsapp';

/**
 * Custom Emerald Green SVG Marker Icon (zero external PNG asset issues on Vercel)
 */
const createEmeraldMarkerIcon = () =>
  L.divIcon({
    className: 'kayesh-map-pin',
    html: `<div style="position:relative;width:36px;height:44px;display:flex;align-items:center;justify-content:center;cursor:grab;">
      <svg viewBox="0 0 36 44" width="36" height="44" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 6px 10px rgba(11,22,40,0.35));">
        <path d="M18 2C9.716 2 3 8.716 3 17C3 28.25 18 42 18 42C18 42 33 28.25 33 17C33 8.716 26.284 2 18 2Z" fill="#0B1628" stroke="#F8FAFC" stroke-width="2.5"/>
        <circle cx="18" cy="17" r="6" fill="#10B981"/>
      </svg>
    </div>`,
    iconSize: [36, 44],
    iconAnchor: [18, 42],
  });

/**
 * KAYESH Interactive Location Picker
 * - Full-screen native experience on mobile, Liquid Glass modal on desktop
 * - OpenStreetMap + Leaflet (zero paid API keys)
 * - Autocomplete search via Nominatim + instant Tenkasi landmarks fallback
 * - Use My Current Location (Geolocation API)
 * - Click/tap map to drop marker + draggable marker
 * - Captures latitude, longitude, formatted address & Google Maps link
 */
export default function LocationPickerModal({
  isOpen,
  onClose,
  onConfirm,
  fieldLabel = 'Pickup Location',
  initialLocation = null,
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);
  const searchTimeoutRef = useRef(null);

  const defaultLat = initialLocation?.lat ?? COMPANY_INFO.defaultCoords.lat;
  const defaultLng = initialLocation?.lng ?? COMPANY_INFO.defaultCoords.lng;

  const [selectedCoords, setSelectedCoords] = useState({
    lat: defaultLat,
    lng: defaultLng,
  });
  const [address, setAddress] = useState(
    initialLocation?.address || COMPANY_INFO.address
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isReverseGeocoding, setIsReverseGeocoding] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [geoError, setGeoError] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Sync when reopened with new initialLocation
  useEffect(() => {
    if (isOpen) {
      const lat = initialLocation?.lat ?? COMPANY_INFO.defaultCoords.lat;
      const lng = initialLocation?.lng ?? COMPANY_INFO.defaultCoords.lng;
      setSelectedCoords({ lat, lng });
      setAddress(
        initialLocation?.address ||
          (fieldLabel.toLowerCase().includes('destination')
            ? 'Tap map or search destination'
            : COMPANY_INFO.address)
      );
      setSearchQuery('');
      setSuggestions([]);
      setShowSuggestions(false);
      setGeoError('');
    }
  }, [isOpen, initialLocation, fieldLabel]);

  // Lock body scroll & handle Escape key while open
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

  // Reverse geocode lat/lng using Nominatim (free, zero API key)
  const reverseGeocode = useCallback(async (lat, lng) => {
    setIsReverseGeocoding(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&addressdetails=1&accept-language=en`
      );
      if (!res.ok) throw new Error('Geocoding unavailable');
      const data = await res.json();
      if (data && data.display_name) {
        setAddress(data.display_name);
      } else {
        setAddress(`Pinned Location (${lat.toFixed(5)}, ${lng.toFixed(5)})`);
      }
    } catch {
      setAddress(`Pinned Location (${lat.toFixed(5)}, ${lng.toFixed(5)})`);
    } finally {
      setIsReverseGeocoding(false);
    }
  }, []);

  // Initialize Leaflet map when modal opens
  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      if (!mapContainerRef.current) return;

      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }

      const startLat = initialLocation?.lat ?? COMPANY_INFO.defaultCoords.lat;
      const startLng = initialLocation?.lng ?? COMPANY_INFO.defaultCoords.lng;

      const map = L.map(mapContainerRef.current, {
        center: [startLat, startLng],
        zoom: 14,
        zoomControl: true,
        attributionControl: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap',
      }).addTo(map);

      const marker = L.marker([startLat, startLng], {
        draggable: true,
        icon: createEmeraldMarkerIcon(),
      }).addTo(map);

      marker.on('dragend', () => {
        const pos = marker.getLatLng();
        setSelectedCoords({ lat: pos.lat, lng: pos.lng });
        setGeoError('');
        reverseGeocode(pos.lat, pos.lng);
      });

      map.on('click', (e) => {
        const { lat, lng } = e.latlng;
        marker.setLatLng([lat, lng]);
        setSelectedCoords({ lat, lng });
        setGeoError('');
        reverseGeocode(lat, lng);
      });

      mapInstanceRef.current = map;
      markerRef.current = marker;

      setTimeout(() => {
        if (mapInstanceRef.current) mapInstanceRef.current.invalidateSize();
      }, 120);
      setTimeout(() => {
        if (mapInstanceRef.current) mapInstanceRef.current.invalidateSize();
      }, 420);
    }, 60);

    return () => {
      clearTimeout(timer);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markerRef.current = null;
      }
    };
  }, [isOpen, initialLocation, reverseGeocode]);

  // Move map + marker programmatically
  const focusMapLocation = useCallback((lat, lng, zoom = 16) => {
    setSelectedCoords({ lat, lng });
    if (markerRef.current) {
      markerRef.current.setLatLng([lat, lng]);
    }
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([lat, lng], zoom, { duration: 0.7 });
    }
  }, []);

  // Debounced autocomplete search
  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    setGeoError('');

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    if (!val.trim() || val.trim().length < 2) {
      setSuggestions([]);
      setShowSuggestions(val.trim().length === 0);
      return;
    }

    setShowSuggestions(true);
    setIsSearching(true);

    searchTimeoutRef.current = setTimeout(async () => {
      // Combine instant local matches with Nominatim live search
      const q = val.trim().toLowerCase();
      const localMatches = QUICK_LOCATIONS.filter(
        (loc) =>
          loc.name.toLowerCase().includes(q) ||
          loc.address.toLowerCase().includes(q)
      ).map((loc) => ({
        id: `local-${loc.name}`,
        label: loc.name,
        address: loc.address,
        lat: loc.lat,
        lng: loc.lng,
        isLocal: true,
      }));

      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&countrycodes=in&accept-language=en&q=${encodeURIComponent(
            val.trim()
          )}`
        );
        if (!res.ok) throw new Error('Search failed');
        const data = await res.json();
        const remoteMatches = (data || []).map((item) => ({
          id: `osm-${item.place_id}`,
          label: item.name || item.display_name.split(',')[0],
          address: item.display_name,
          lat: parseFloat(item.lat),
          lng: parseFloat(item.lon),
          isLocal: false,
        }));
        setSuggestions([...localMatches, ...remoteMatches]);
      } catch {
        setSuggestions(localMatches);
      } finally {
        setIsSearching(false);
      }
    }, 420);
  };

  const handleSelectSuggestion = (item) => {
    setSearchQuery(item.label);
    setAddress(item.address);
    setShowSuggestions(false);
    setGeoError('');
    focusMapLocation(item.lat, item.lng, 16);
  };

  // Use Current Location (Browser Geolocation API)
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setGeoError('');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        focusMapLocation(latitude, longitude, 17);
        reverseGeocode(latitude, longitude);
        setIsLocating(false);
        setShowSuggestions(false);
      },
      (err) => {
        setIsLocating(false);
        if (err.code === 1) {
          setGeoError('Location permission denied. Please search or tap on the map.');
        } else {
          setGeoError('Unable to detect current location. Please tap on the map.');
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const handleConfirm = () => {
    const cleanAddr =
      address && !address.startsWith('Tap map or search')
        ? address
        : `Pinned Location (${selectedCoords.lat.toFixed(5)}, ${selectedCoords.lng.toFixed(5)})`;

    onConfirm({
      address: cleanAddr,
      lat: selectedCoords.lat,
      lng: selectedCoords.lng,
      googleMapsLink: buildGoogleMapsLink(selectedCoords.lat, selectedCoords.lng),
    });
    onClose();
  };

  const mapsLink = buildGoogleMapsLink(selectedCoords.lat, selectedCoords.lng);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-end md:items-center justify-center bg-[#0B1628]/60 backdrop-blur-sm md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Select ${fieldLabel}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full h-[88dvh] max-h-[88dvh] rounded-t-[28px] md:rounded-3xl md:max-w-3xl md:h-[85vh] md:max-h-[760px] flex flex-col overflow-hidden bg-[#F8FAFC] shadow-[0_24px_70px_-16px_rgba(11,22,40,0.45)] border-t border-white md:border"
          >
            {/* Mobile drag handle indicator */}
            <div className="flex md:hidden justify-center pt-2.5 pb-1 shrink-0">
              <span className="w-10 h-1 rounded-full bg-[#0B1628]/20" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-[#0B1628]/10 bg-[#F8FAFC] shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#0B1628] text-[#F8FAFC] flex items-center justify-center shrink-0">
                  <Navigation className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-extrabold text-[#0B1628] leading-tight truncate">
                    Select {fieldLabel}
                  </h3>
                  <p className="text-[11px] text-[#0B1628]/60 truncate">
                    Search, tap the map, or drag the marker to refine
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="btn-press w-10 h-10 rounded-full bg-[#0B1628]/5 hover:bg-[#0B1628]/10 text-[#0B1628] flex items-center justify-center shrink-0"
                aria-label="Close location picker"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search & Current Location Bar */}
            <div className="px-4 sm:px-6 py-3 border-b border-[#0B1628]/10 bg-[#F8FAFC]/95 relative z-30 shrink-0">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#0B1628]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    onFocus={() => setShowSuggestions(true)}
                    placeholder={`Search ${fieldLabel.toLowerCase()} address or landmark...`}
                    className="w-full h-11 pl-10 pr-9 rounded-2xl bg-[#0B1628]/[0.04] border border-[#0B1628]/12 text-[#0B1628] placeholder-[#0B1628]/40 text-sm focus:outline-none focus:border-[#10B981] focus:bg-white transition-colors"
                  />
                  {isSearching ? (
                    <Loader2 className="w-4 h-4 text-[#10B981] animate-spin absolute right-3 top-1/2 -translate-y-1/2" />
                  ) : (
                    searchQuery && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setSuggestions([]);
                        }}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#0B1628]/45 hover:text-[#0B1628]"
                        aria-label="Clear search"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleUseCurrentLocation}
                  disabled={isLocating}
                  className="btn-press h-11 px-4 rounded-2xl border border-[#10B981]/35 bg-[#10B981]/10 hover:bg-[#10B981]/20 text-[#0B1628] text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shrink-0 disabled:opacity-60"
                >
                  {isLocating ? (
                    <Loader2 className="w-4 h-4 text-[#10B981] animate-spin" />
                  ) : (
                    <Crosshair className="w-4 h-4 text-[#10B981]" />
                  )}
                  <span>{isLocating ? 'Locating...' : 'Use Current Location'}</span>
                </button>
              </div>

              {geoError && (
                <p className="text-[11px] font-medium text-[#0B1628] bg-[#0B1628]/5 border border-[#0B1628]/10 rounded-xl px-3 py-2 mt-2">
                  {geoError}
                </p>
              )}

              {/* Autocomplete Dropdown */}
              {showSuggestions && (
                <div className="absolute left-4 right-4 sm:left-6 sm:right-6 top-full mt-1.5 rounded-2xl liquid-glass-strong bg-[#F8FAFC] border border-[#0B1628]/12 shadow-glass-lg overflow-hidden max-h-60 overflow-y-auto z-40">
                  {suggestions.length > 0 ? (
                    <ul className="divide-y divide-[#0B1628]/6">
                      {suggestions.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => handleSelectSuggestion(item)}
                            className="w-full text-left px-4 py-3 hover:bg-[#10B981]/10 transition-colors flex items-start gap-3"
                          >
                            <MapPin className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                            <div className="min-w-0">
                              <div className="text-sm font-bold text-[#0B1628] truncate">
                                {item.label}
                              </div>
                              <div className="text-xs text-[#0B1628]/60 line-clamp-1">
                                {item.address}
                              </div>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="p-2">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#0B1628]/45 px-2.5 py-1.5">
                        Quick Tenkasi & South TN Locations
                      </div>
                      <ul className="divide-y divide-[#0B1628]/6">
                        {QUICK_LOCATIONS.map((loc) => (
                          <li key={loc.name}>
                            <button
                              type="button"
                              onClick={() =>
                                handleSelectSuggestion({
                                  label: loc.name,
                                  address: loc.address,
                                  lat: loc.lat,
                                  lng: loc.lng,
                                })
                              }
                              className="w-full text-left px-3 py-2.5 hover:bg-[#10B981]/10 rounded-xl transition-colors flex items-center gap-2.5"
                            >
                              <MapPin className="w-4 h-4 text-[#10B981] shrink-0" />
                              <div className="min-w-0">
                                <div className="text-xs sm:text-sm font-bold text-[#0B1628] truncate">
                                  {loc.name}
                                </div>
                                <div className="text-[11px] text-[#0B1628]/55 truncate">
                                  {loc.address}
                                </div>
                              </div>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Interactive Map Area */}
            <div className="relative flex-1 min-h-[240px] w-full bg-[#F8FAFC]">
              <div ref={mapContainerRef} className="w-full h-full" />

              {/* Subtle helper pill floating over map */}
              <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 z-[400] px-3.5 py-1.5 rounded-full liquid-glass-dark text-[#F8FAFC] text-[11px] font-semibold whitespace-nowrap">
                Tap map or drag pin to set exact spot
              </div>
            </div>

            {/* Footer: Confirmed Coordinates + Formatted Address + Confirm Button */}
            <div className="px-4 sm:px-6 py-4 border-t border-[#0B1628]/10 bg-[#F8FAFC]/95 backdrop-blur-xl pb-safe md:pb-4 shrink-0">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#0B1628]/55">
                      <MapPin className="w-3 h-3 text-[#10B981]" />
                      Selected Address
                    </span>
                    {isReverseGeocoding && (
                      <span className="inline-flex items-center gap-1 text-[10px] text-[#10B981] font-semibold">
                        <Loader2 className="w-3 h-3 animate-spin" />
                        Updating...
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-[#0B1628] line-clamp-2 leading-snug">
                    {address}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-[11px] text-[#0B1628]/55 font-mono">
                    <span>
                      Lat: {selectedCoords.lat.toFixed(6)}, Lng: {selectedCoords.lng.toFixed(6)}
                    </span>
                    <a
                      href={mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans font-semibold text-[#10B981] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleConfirm}
                  className="btn-press btn-emerald h-12 px-6 rounded-2xl text-sm flex items-center justify-center gap-2 shrink-0 w-full sm:w-auto"
                >
                  <Check className="w-4 h-4 stroke-[2.75]" />
                  <span>Confirm Location</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
