import React from 'react';
import { MapPin, Search, Loader2 } from 'lucide-react';

export default function LocationSuggestions({ suggestions, query, isSearching, error, onSearch, onSelect }) {
  return (
    <div onKeyDown={(event) => {
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
      const buttons = [...event.currentTarget.querySelectorAll('button:not(:disabled)')];
      const current = buttons.indexOf(document.activeElement);
      if (current < 0) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
        : (current + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length;
      buttons[next]?.focus();
    }}>
      {suggestions.length > 0 ? (
        <ul className="max-h-56 overflow-y-auto divide-y divide-[#0B1628]/[0.06]" aria-label="Suggested places">
          {suggestions.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => onSelect(item)}
                className="w-full text-left px-3.5 py-2.5 hover:bg-[#10B981]/10 focus-visible:bg-[#10B981]/10 focus-visible:outline-none transition-colors flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <span className="min-w-0 flex-1">
                  <span className="block text-xs sm:text-sm font-extrabold text-[#0B1628]">{item.label}</span>
                  <span className="block text-[11px] text-[#0B1628]/70 line-clamp-2">{item.address}</span>
                </span>
                <span className="text-[10px] text-[#0B1628]/70 shrink-0 pt-0.5" title="Straight-line distance from the search origin, not driving distance">
                  ~{item.dist < 1 ? '<1' : Math.round(item.dist)} km
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="px-4 py-3 text-xs text-[#0B1628]/70">
          {isSearching ? 'Finding matching cities, addresses and landmarks…'
            : query.trim().length < 3 ? 'Type at least 3 characters to search cities, addresses and landmarks.'
              : 'No matching places yet. Try adding the city name or pick on the map.'}
        </p>
      )}
      {isSearching && (
        <p role="status" className="flex items-center gap-2 px-4 py-3 text-xs font-bold text-[#047857] border-t border-[#0B1628]/[0.06]">
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          Searching online…
        </p>
      )}
      {query.trim().length >= 3 && !isSearching && error && (
        <button type="button" onClick={onSearch} disabled={isSearching}
          className="w-full flex items-center gap-2 px-4 py-3 text-xs font-extrabold text-[#047857] bg-[#10B981]/5 hover:bg-[#10B981]/10 border-t border-[#0B1628]/[0.06] disabled:opacity-60">
          {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
          Retry online search
        </button>
      )}
      <p role="status" className="px-4 py-2 text-[10px] text-[#0B1628]/70">
        {error || 'City suggestions mark the city centre. Use the map for an exact address.'}
      </p>
      {suggestions.some((item) => !item.isLocal) && (
        <p className="px-4 pb-2 text-[10px] text-[#0B1628]/70">Search by Photon · © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">OpenStreetMap contributors</a></p>
      )}
    </div>
  );
}
