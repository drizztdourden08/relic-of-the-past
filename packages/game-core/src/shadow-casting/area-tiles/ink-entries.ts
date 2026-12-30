/* @layer bridge-wasm @kind logic */
import { BRIGHTEST_INK, CHANNEL_MASK } from './area-tiles.constants';

const inkEntries = (cgram: Uint16Array): Uint8Array =>
  Uint8Array.from(cgram, (color, entry) => {
    const brightest = Math.max(color & CHANNEL_MASK, (color >> 5) & CHANNEL_MASK, (color >> 10) & CHANNEL_MASK);
    return entry > 0 && brightest <= BRIGHTEST_INK ? 1 : 0;
  });

export { inkEntries };
