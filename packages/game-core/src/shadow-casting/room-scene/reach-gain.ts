/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { SceneLamp } from '../height-scene';
import { LEDGE_LAMP, ROOM_TILES } from './room-scene.constants';
import type { RoomLevels } from './room-scene.type';

const lightAt = (lamps: readonly SceneLamp[], x: number, y: number): number => 1 - Math.exp(-LEDGE_LAMP.fills * lamps.reduce((sum, lamp) => {
  const fall = Math.max(0, 1 - ((lamp.x - x) ** 2 + (lamp.y - y) ** 2) / lamp.radius ** 2);
  return sum + lamp.strength * fall * fall;
}, 0));

const reachGain = (before: readonly SceneLamp[], after: readonly SceneLamp[], { tiles, isRoof }: RoomLevels): number => {
  let gain = 0, cells = 0;
  for (const [cell, level] of tiles.entries()) {
    if (level === null || isRoof[cell] === 1) continue;
    const x = ((cell % ROOM_TILES) + 0.5) * TILE_PX, y = (Math.floor(cell / ROOM_TILES) + 0.5) * TILE_PX;
    gain += lightAt(after, x, y) - lightAt(before, x, y);
    cells += 1;
  }
  return gain / Math.max(1, cells);
};

export { reachGain };
