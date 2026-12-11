/**
 * A link that opens on a place and a camera: ?lat=…&lng=…[&zoom=…][&cam=…],
 * or on the owner's own place: ?home=1.
 * Pure, so the page and the tests share it.
 */
export interface DeepLink {
  at?: { lat: number; lng: number; zoom?: number };
  cam?: string;
  home?: true;
}

const within = (text: string | null, min: number, max: number): number | undefined => {
  const n = text?.trim() ? Number(text) : NaN;
  return n >= min && n <= max ? n : undefined;
};

export function parseDeepLink(search: string): DeepLink {
  const p = new URLSearchParams(search);
  const lat = within(p.get('lat'), -90, 90);
  const lng = within(p.get('lng'), -180, 180);
  const zoom = within(p.get('zoom'), 1, 20);
  const cam = p.get('cam') || undefined;
  return {
    ...(lat !== undefined && lng !== undefined && { at: { lat, lng, ...(zoom !== undefined && { zoom }) } }),
    ...(cam && { cam }),
    ...(p.get('home') === '1' && { home: true as const }),
  };
}
