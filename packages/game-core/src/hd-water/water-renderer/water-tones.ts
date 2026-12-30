/* @layer bridge-wasm @kind logic */
import { CHANNEL_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { WATER_COLOR_ENTRIES } from '../water-ground';

const waterTones = (palette: Uint16Array): Float32Array => Float32Array.from(WATER_COLOR_ENTRIES.flatMap((entry) => {
  const color = palette[entry] ?? 0;
  return [color & CHANNEL_MASK, (color >> 5) & CHANNEL_MASK, (color >> 10) & CHANNEL_MASK, CHANNEL_MASK].map((part) => part / CHANNEL_MASK);
}));

export { waterTones };
