/* @layer bridge-wasm @kind logic */
import { BLOCK_TILES, MIDDLE_AT } from './world-map.constants';
import type { WorldMapSide, WorldMapSource } from './world-map.type';

const isInMiddle = (at: number): boolean => at >= MIDDLE_AT && at < MIDDLE_AT + BLOCK_TILES;

/** The light map is stored as four blocks, the dark one as the middle block alone. */
const tileAt = ({ light, dark }: WorldMapSource, side: WorldMapSide, x: number, y: number): number => {
  if (side === 'dark' && isInMiddle(x) && isInMiddle(y)) return dark[(y - MIDDLE_AT) * BLOCK_TILES + x - MIDDLE_AT] ?? 0;
  const block = Math.floor(y / BLOCK_TILES) * 2 + Math.floor(x / BLOCK_TILES);
  return light[(block * BLOCK_TILES + (y % BLOCK_TILES)) * BLOCK_TILES + (x % BLOCK_TILES)] ?? 0;
};

export { tileAt };
