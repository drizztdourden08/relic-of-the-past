/* @layer bridge-wasm @kind logic */
import type { Pot } from './pots.type';
import { ROOM_TILES } from './room-scene.constants';

const withoutPots = (isStanding: Uint8Array, pots: readonly Pot[]): Uint8Array => {
  const others = isStanding.slice();
  for (const { cell } of pots) for (const at of [cell, cell + 1, cell + ROOM_TILES, cell + ROOM_TILES + 1]) others[at] = 0;
  return others;
};

export { withoutPots };
