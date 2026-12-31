/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { hangDeck } from '../height-scene';
import type { SceneDraft } from '../height-scene';
import { ROOM_SIDE, ROOM_TILES, WALK_FROM, WALK_TO } from './room-scene.constants';
import type { RoomLevels } from './room-scene.type';

const hangWalks = (draft: SceneDraft, { below, tiles }: RoomLevels): void => {
  const walks = below.flatMap((level, cell) => (level === null ? [] : [cell]));
  hangDeck(draft, walks, { from: WALK_FROM, to: WALK_TO });
  for (const cell of walks) {
    const top = Math.floor(cell / ROOM_TILES) * TILE_PX, left = (cell % ROOM_TILES) * TILE_PX, own = tiles[cell], level = typeof own === 'number' ? own : 0;
    for (let y = Math.max(0, top - 1); y < Math.min(ROOM_SIDE, top + TILE_PX + 1); y += 1) {
      draft.hangAbove.fill(level, y * ROOM_SIDE + Math.max(0, left - 1), y * ROOM_SIDE + Math.min(ROOM_SIDE, left + TILE_PX + 1));
    }
  }
};

export { hangWalks };
