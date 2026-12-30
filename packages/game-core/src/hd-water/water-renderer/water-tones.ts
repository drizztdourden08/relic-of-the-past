/* @layer bridge-wasm @kind logic */
import { CHANNEL_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';

const waterTones = (palette: Uint16Array, entries: readonly number[]): Float32Array => Float32Array.from(entries.flatMap((entry) => {
  const color = palette[entry] ?? 0;
  return [color & CHANNEL_MASK, (color >> 5) & CHANNEL_MASK, (color >> 10) & CHANNEL_MASK, CHANNEL_MASK].map((part) => part / CHANNEL_MASK);
}));

export { waterTones };
