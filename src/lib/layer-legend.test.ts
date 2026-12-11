import { describe, expect, it } from 'vitest';
import { layerKey } from './layer-legend';
import { MAP_DEFAULTS } from './map-palette';

const sats = [
  { category: 'military', color: '#FF3D3D' },
  { category: 'military', color: '#FFFFFF' },
  { category: 'military', color: '#ff3d3d' },
  { category: 'comms', color: '#B388FF' },
];
const colors = (key: string, palette = MAP_DEFAULTS) => layerKey(key, sats, palette).map(e => e.color);

describe('layerKey', () => {
  it('follows the live CSS variable for a one-colour layer', () => {
    expect(colors('flights')).toEqual(['var(--map-flight-civil)']);
    expect(colors('jets')).toEqual(['var(--map-flight-gov)']);
    expect(colors('cctv')).toEqual(['var(--map-cctv)']);
  });

  it('lists each mission colour of a satellite category once', () => {
    expect(colors('sat_military')).toEqual(['#ff3d3d', '#ffffff']);
    expect(colors('satellites')).toEqual(['#ff3d3d', '#ffffff', '#b388ff']);
  });

  it('collapses a recoloured category to the chosen colour', () => {
    expect(colors('sat_military', { ...MAP_DEFAULTS, satMilitary: '#123456' })).toEqual(['#123456']);
  });

  it('names the colours of a layer that has several', () => {
    expect(layerKey('maritime', [], MAP_DEFAULTS).map(e => e.label)).toEqual(['military / naval base', 'tanker / energy port', 'cargo / port', 'other']);
    expect(layerKey('earthquakes', [], MAP_DEFAULTS).map(e => e.label)).toEqual(['M2.5', 'M4', 'M6+']);
  });

  it('has no key for an unknown layer or an empty category', () => {
    expect(layerKey('wind', sats, MAP_DEFAULTS)).toEqual([]);
    expect(layerKey('sat_science', sats, MAP_DEFAULTS)).toEqual([]);
  });
});
