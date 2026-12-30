/* @layer bridge-wasm @kind logic */
import { BLOCK_REACH, ROOM_SPAN } from './room-state.constants';

const coveredCells = (layout: string | null): ReadonlySet<number> => {
  const [blocks = ''] = (layout ?? '').split('|');
  const tiles = blocks.split(',').filter(Boolean).map(Number);
  return new Set(tiles.flatMap((tile) => BLOCK_REACH.flatMap((down) => BLOCK_REACH.map((right) => tile + down * ROOM_SPAN + right))));
};

export { coveredCells };
