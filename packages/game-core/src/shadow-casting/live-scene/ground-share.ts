/* @layer bridge-wasm @kind logic */
import { GROUND_COLORS, GROUND_GONE } from './live-scene.constants';

const lightOf = (color: number): number => (color & 31) + ((color >> 5) & 31) + ((color >> 10) & 31);

const lightIn = (colors: Uint16Array): number => colors.subarray(GROUND_COLORS.first, GROUND_COLORS.end).reduce((sum, color) => sum + lightOf(color), 0);

const groundShare = (whole: Uint16Array | null, shown: Uint16Array): number => {
  const all = whole ? lightIn(whole) : 0;
  return all === 0 ? 1 : Math.min(1, Math.max(0, lightIn(shown) / all - GROUND_GONE) / (1 - GROUND_GONE));
};

export { groundShare };
