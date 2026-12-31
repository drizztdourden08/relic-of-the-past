/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../shadow-casting/area-tiles';
import { STILL_WORDS } from './land-builder.constants';

const samePictures = (known: Uint16Array, { vram, tileBase }: Pick<AreaTiles, 'vram' | 'tileBase'>): boolean => {
  for (let at = 0; at < STILL_WORDS; at += 1) if (known[at] !== vram[tileBase + at]) return false;
  return true;
};

export { samePictures };
