'use client';

import { useEffect, useMemo, useState } from 'react';
import { Plane } from 'lucide-react';
import { layerKey } from '@/lib/layer-legend';
import { MAP_DEFAULTS, readMapPalette } from '@/lib/map-palette';
import { STYLE_EVENT } from '@/lib/style-tokens';

const PLANE_LAYERS = new Set(['flights', 'private', 'jets', 'military']);

/** The live palette, re-read whenever the Style Studio changes it. */
function useMapPalette() {
  const [palette, setPalette] = useState(MAP_DEFAULTS);
  useEffect(() => {
    const read = () => {
      const style = getComputedStyle(document.body);
      setPalette(readMapPalette(name => style.getPropertyValue(name)));
    };
    read();
    window.addEventListener(STYLE_EVENT, read);
    return () => window.removeEventListener(STYLE_EVENT, read);
  }, []);
  return palette;
}

/** The colour key under an active layer's name. */
export default function LayerKey({ layer, satellites = [] }: { layer: string; satellites?: { category?: string; color?: string }[] }) {
  const palette = useMapPalette();
  // The panel re-renders on hover, and the catalogue holds thousands of satellites.
  const entries = useMemo(() => layerKey(layer, satellites, palette), [layer, satellites, palette]);
  if (!entries.length) return null;
  return (
    <span aria-hidden className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[9px] normal-case tracking-normal text-white/45">
      {entries.map(({ color, label }) => (
        <span key={label ?? color} className="flex items-center gap-1">
          {PLANE_LAYERS.has(layer)
            ? <Plane className="w-2.5 h-2.5" style={{ color, fill: color }} />
            : <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />}
          {label}
        </span>
      ))}
    </span>
  );
}
