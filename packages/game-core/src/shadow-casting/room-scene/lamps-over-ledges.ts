/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { SceneLamp } from '../height-scene';
import { LAMP_FLOOR_TILES, LEDGE_LAMP, LOWER_FLOOR, ROOM_TILES } from './room-scene.constants';
import type { RoomLevels } from './room-scene.type';

const lampsOverLedges = (lamps: readonly SceneLamp[], { tiles, isRoof, isStanding }: RoomLevels): SceneLamp[] => {
  const levelsNear = ({ x, y }: SceneLamp, reach: number): number[] => {
    const col = x / TILE_PX - 0.5, row = y / TILE_PX - 0.5;
    return tiles.flatMap((level, cell) => {
      const away = Math.hypot((cell % ROOM_TILES) - col, Math.floor(cell / ROOM_TILES) - row);
      return typeof level === 'number' && isRoof[cell] !== 1 && isStanding[cell] !== 1 && away <= reach ? [level] : [];
    });
  };
  const drops = lamps.map((lamp) => {
    const own = Math.max(...levelsNear(lamp, LAMP_FLOOR_TILES)), lowest = Math.min(...levelsNear(lamp, lamp.radius / TILE_PX));
    return Number.isFinite(own) ? Math.min(1, Math.max(0, (own - lowest) / -LOWER_FLOOR)) : 0;
  });
  const part = Math.min(1, LEDGE_LAMP.few / Math.max(1, drops.filter((drop) => drop > 0).length));
  return lamps.map((lamp, at) => {
    const drop = (drops[at] ?? 0) * part;
    return drop === 0 ? lamp : { ...lamp, height: lamp.height + drop * LEDGE_LAMP.higher, radius: lamp.radius * (1 + drop * LEDGE_LAMP.farther) };
  });
};

export { lampsOverLedges };
