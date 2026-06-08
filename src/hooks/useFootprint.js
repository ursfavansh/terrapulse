import { useState, useCallback, useEffect } from 'react';
import { calcFootprint } from '../utils/carbon.js';

/** Default slider values */
const DEFAULTS = {
  car_km: 150,
  flights: 2,
  meat_days: 4,
  local_food: 30,
  electricity_kwh: 300,
  renewable: 10,
  new_clothes: 3,
  electronics: 2,
};

const STORAGE_KEY = 'terrapulse_values_v1';

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULTS;
    const parsed = JSON.parse(raw);
    // Validate — only keep known numeric keys
    const clean = { ...DEFAULTS };
    for (const key of Object.keys(DEFAULTS)) {
      if (typeof parsed[key] === 'number' && isFinite(parsed[key])) {
        clean[key] = parsed[key];
      }
    }
    return clean;
  } catch {
    return DEFAULTS;
  }
}

/**
 * Manages all footprint state, derived totals, and localStorage persistence.
 */
export function useFootprint() {
  const [values, setValues] = useState(loadSaved);

  // Persist on every change
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(values)); } catch { /* quota */ }
  }, [values]);

  const breakdown = calcFootprint(values);

  const setSlider = useCallback((id, val) => {
    setValues(prev => ({ ...prev, [id]: val }));
  }, []);

  const reset = useCallback(() => setValues(DEFAULTS), []);

  return { values, setSlider, breakdown, reset };
}
