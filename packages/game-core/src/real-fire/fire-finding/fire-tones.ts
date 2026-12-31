/* @layer bridge-wasm @kind logic */
import { HOT_ENTRY, PALETTE_COLORS, WARM_ENTRY } from '../real-fire.constants';
import type { FireTone } from '../real-fire.type';

const toneAt = (cgram: Uint16Array, entry: number): FireTone => {
  const word = cgram[entry] ?? 0;
  return [(word & 31) / 31, (word >> 5 & 31) / 31, (word >> 10 & 31) / 31];
};

const fireTones = (cgram: Uint16Array, palette: number): { hot: FireTone; warm: FireTone } =>
  ({ hot: toneAt(cgram, palette * PALETTE_COLORS + HOT_ENTRY), warm: toneAt(cgram, palette * PALETTE_COLORS + WARM_ENTRY) });

export { fireTones };
