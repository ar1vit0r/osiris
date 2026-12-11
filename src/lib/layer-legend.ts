/** What the dots and planes of a layer look like, for the key under its row. */
import { MAP_VARS, satColorFor, type MapPalette, type MapPaletteKey } from './map-palette';

export interface LegendEntry {
  color: string;
  /** Only where one layer draws several colours. */
  label?: string;
}

interface Sat {
  category?: string;
  color?: string;
}

const PALETTE_LAYERS: Record<string, MapPaletteKey> = {
  flights: 'flightCivil',
  private: 'flightPrivate',
  jets: 'flightGov',
  military: 'flightMilitary',
  cctv: 'cctv',
};

const SAT_LAYERS: Record<string, string> = {
  sat_comms: 'comms',
  sat_military: 'military',
  sat_navigation: 'navigation',
  sat_earth: 'earth_obs',
  sat_science: 'science',
};

/** These mirror the literal paint colours in OsirisMap (ship-dots, maritime-dots, eq-circles). */
const FIXED_LAYERS: Record<string, LegendEntry[]> = {
  maritime: [
    { color: '#D32F2F', label: 'military / naval base' },
    { color: '#E65100', label: 'tanker / energy port' },
    { color: '#26C6DA', label: 'cargo / port' },
    { color: '#B0BEC5', label: 'other' },
  ],
  earthquakes: [
    { color: '#F9A825', label: 'M2.5' },
    { color: '#E65100', label: 'M4' },
    { color: '#D32F2F', label: 'M6+' },
  ],
};

export function layerKey(layer: string, satellites: readonly Sat[], palette: MapPalette): LegendEntry[] {
  const key = PALETTE_LAYERS[layer];
  if (key) return [{ color: `var(${MAP_VARS[key]})` }];
  const category = SAT_LAYERS[layer];
  if (!category && layer !== 'satellites') return FIXED_LAYERS[layer] ?? [];
  const shown = category ? satellites.filter(s => s.category === category) : satellites;
  const colors = shown.map(s => satColorFor(s.category, s.color, palette).toLowerCase());
  return [...new Set(colors)].map(color => ({ color }));
}
