/* @layer bridge-wasm @kind logic */
import { CHANNEL_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { brightness } from '../ground-surfaces';
import type { FloorLand } from '../ground-surfaces';
import { EARTH_MIXES, SAND_MIXES, TONES_PER_LAND } from './ground-renderer.constants';
import type { FiveBitColor, FloorInk } from './ground-renderer.type';

const colorOf = (color: number): FiveBitColor => [color & CHANNEL_MASK, (color >> 5) & CHANNEL_MASK, (color >> 10) & CHANNEL_MASK];
const between = (from: FiveBitColor, to: FiveBitColor, share: number): FiveBitColor => {
  const part = (at: 0 | 1 | 2): number => Math.round(from[at] + (to[at] - from[at]) * share);
  return [part(0), part(1), part(2)];
};

const floorTones = (palette: Uint16Array, { base, inks, isSand }: FloorLand): FiveBitColor[] => {
  const colors = inks.map((ink) => palette[ink] ?? 0).sort((one, other) => brightness(one) - brightness(other));
  const own: Record<FloorInk, FiveBitColor> = { ground: colorOf(palette[base] ?? 0), low: colorOf(colors[0] ?? 0), high: colorOf(colors.at(-1) ?? 0), black: [0, 0, 0] };
  const tones = Array.from({ length: TONES_PER_LAND }, () => own.ground);
  for (const [tone, from, to, share] of isSand ? SAND_MIXES : EARTH_MIXES) tones[tone] = between(own[from], own[to], share);
  return tones;
};

export { floorTones };
