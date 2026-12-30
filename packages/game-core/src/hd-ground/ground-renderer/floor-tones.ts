/* @layer bridge-wasm @kind logic */
import { brightness } from '../ground-surfaces';
import type { FloorLand } from '../ground-surfaces';
import { fiveBit } from './five-bit';
import { EARTH_MIXES, SAND_MIXES, TONES_PER_LAND } from './ground-renderer.constants';
import type { FiveBitColor, FloorInk } from './ground-renderer.type';


const floorTones = (palette: Uint16Array, { base, inks, isSand }: FloorLand): FiveBitColor[] => {
  const colors = inks.map((ink) => palette[ink] ?? 0).sort((one, other) => brightness(one) - brightness(other));
  const own: Record<FloorInk, FiveBitColor> = { ground: fiveBit.of(palette[base] ?? 0), low: fiveBit.of(colors[0] ?? 0), high: fiveBit.of(colors.at(-1) ?? 0), black: [0, 0, 0] };
  const tones = Array.from({ length: TONES_PER_LAND }, () => own.ground);
  for (const [tone, from, to, share] of isSand ? SAND_MIXES : EARTH_MIXES) tones[tone] = fiveBit.between(own[from], own[to], share);
  return tones;
};

export { floorTones };
