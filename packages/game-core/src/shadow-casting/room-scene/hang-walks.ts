/* @layer bridge-wasm @kind logic */
import { roomGroundLevelsOf } from '@rotp/game-data';
import { TILE_PX } from '../area-tiles';
import type { SceneDraft } from '../height-scene';
import { ROOM_SIDE, ROOM_TILES, WALK_FROM, WALK_TO } from './room-scene.constants';

const passagesOf = (room: number): number[] => {
  const known = roomGroundLevelsOf(room), upper = known?.upper.cells ?? [];
  return (known?.lower?.cells ?? []).flatMap((level, cell) => (typeof level === 'number' && upper[cell] !== 'open' ? [cell] : []));
};

const hangWalks = ({ hangFrom, hangTo }: SceneDraft, room: number): void => {
  for (const cell of passagesOf(room)) {
    const start = Math.floor(cell / ROOM_TILES) * TILE_PX * ROOM_SIDE + (cell % ROOM_TILES) * TILE_PX;
    for (let row = 0; row < TILE_PX; row += 1) {
      hangFrom.fill(WALK_FROM, start + row * ROOM_SIDE, start + row * ROOM_SIDE + TILE_PX);
      hangTo.fill(WALK_TO, start + row * ROOM_SIDE, start + row * ROOM_SIDE + TILE_PX);
    }
  }
};

export { hangWalks };
