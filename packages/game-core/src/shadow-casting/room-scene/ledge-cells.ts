/* @layer bridge-wasm @kind logic */
import { LEDGE_WAYS, LOWEST_LEDGE, ROOM_TILES } from './room-scene.constants';
import type { Ledge, RoomLevels, SeenFloor } from './room-scene.type';

const ledgeCells = ({ tiles, isWall, isRoof, isStanding }: RoomLevels): Ledge[] => {
  const floorToward = (cell: number, [across, down]: readonly [number, number], look: number): SeenFloor | null => {
    let col = cell % ROOM_TILES, row = Math.floor(cell / ROOM_TILES);
    for (let step = 0; step < look; step += 1) {
      col += across;
      row += down;
      const at = row * ROOM_TILES + col;
      if (col < 0 || row < 0 || col >= ROOM_TILES || row >= ROOM_TILES || isRoof[at] === 1) return null;
      const level = tiles[at];
      if (typeof level === 'number' && isStanding[at] !== 1) return { level, steps: step + 1 };
    }
    return null;
  };
  const sidesOf = (cell: number): Pick<Ledge, 'low' | 'high'> | null => LEDGE_WAYS.map(({ across, down, thickest }) => {
    const here = floorToward(cell, [across, down], thickest), there = floorToward(cell, [-across, -down], thickest);
    if (here === null || there === null || here.steps + there.steps > thickest || Math.abs(here.level - there.level) < LOWEST_LEDGE) return null;
    return { low: Math.min(here.level, there.level), high: Math.max(here.level, there.level) };
  }).find((sides) => sides !== null) ?? null;
  return tiles.flatMap((_, cell) => {
    const sides = isWall[cell] === 1 && isRoof[cell] !== 1 ? sidesOf(cell) : null;
    return sides ? [{ cell, ...sides }] : [];
  });
};

export { ledgeCells };
