import { useEffect, useRef, useState, useCallback } from 'react';
import { LOCAL_PLACES, rankPlaces, searchMorePlaces } from '../utils/locationSearch';

export default function useLocationSuggestions(query, bias, active, exclude = '') {
  const [remote, setRemote] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState('');
  const requestRef = useRef(null);
  const debounceRef = useRef(null);
  const { lat, lng } = bias;
  const context = `${active}:${query}:${bias.lat}:${bias.lng}:${exclude}`;
  const contextRef = useRef(context);
  contextRef.current = context;

  const search = useCallback(async () => {
    if (!active || query.trim().length < 3) return;
    clearTimeout(debounceRef.current);
    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;
    setIsSearching(true);
    setError('');
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const places = await searchMorePlaces(query, { lat, lng }, controller.signal);
      if (contextRef.current === context && requestRef.current === controller && !controller.signal.aborted) {
        setRemote({ context, places });
        if (!places.length) setError('No online matches found. Add the city name or choose a spot on the map.');
      }
    } catch {
      if (contextRef.current === context && requestRef.current === controller) {
        setError('Online search is unavailable. Use a suggested place, enter an address, or choose on the map.');
      }
    } finally {
      clearTimeout(timeout);
      if (contextRef.current === context && requestRef.current === controller) setIsSearching(false);
    }
  }, [query, lat, lng, active, context]);

  useEffect(() => {
    setError('');
    const shouldSearch = Boolean(active) && query.trim().length >= 3;
    setIsSearching(shouldSearch);
    if (shouldSearch) debounceRef.current = setTimeout(search, 700);
    return () => {
      clearTimeout(debounceRef.current);
      requestRef.current?.abort();
      requestRef.current = null;
    };
  }, [search, active, query]);

  const remotePlaces = remote?.context === context ? remote.places : [];
  const suggestions = rankPlaces([...LOCAL_PLACES, ...remotePlaces], query, bias,
    { exclude, remote: true });
  return { suggestions, isSearching, error, search };
}
