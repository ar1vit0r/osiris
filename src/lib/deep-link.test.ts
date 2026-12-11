import { describe, expect, it } from 'vitest';
import { parseDeepLink } from './deep-link';

describe('parseDeepLink', () => {
  it('reads a place, a zoom and a camera', () => {
    expect(parseDeepLink('?layers=cctv&lat=51.5&lng=-0.12&zoom=14&cam=tfl-1')).toEqual({
      at: { lat: 51.5, lng: -0.12, zoom: 14 },
      cam: 'tfl-1',
    });
  });

  it('needs both coordinates, inside range', () => {
    expect(parseDeepLink('?lat=10')).toEqual({});
    expect(parseDeepLink('?lat=91&lng=0')).toEqual({});
    expect(parseDeepLink('?lat=&lng=0')).toEqual({});
    expect(parseDeepLink('?lat=0&lng=0&zoom=99')).toEqual({ at: { lat: 0, lng: 0 } });
  });

  it('reads a request for the owner\'s own place', () => {
    expect(parseDeepLink('?home=1')).toEqual({ home: true });
    expect(parseDeepLink('?home=yes')).toEqual({});
  });

  it('is empty for an ordinary address', () => {
    expect(parseDeepLink('?layers=cctv')).toEqual({});
  });
});
