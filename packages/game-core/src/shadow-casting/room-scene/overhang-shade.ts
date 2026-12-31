/* @layer bridge-wasm @kind logic */
import { cellPixels } from './cell-pixels';
import { farFrom } from './far-from';
import { BASIN_SHADE, FACE_SHADE, LOWEST_LEDGE, OVERHANG, ROOM_SIDE } from './room-scene.constants';
import type { RoomLevels } from './room-scene.type';
import { walkFloor } from './walk-floor';

const overhangShade = (levels: RoomLevels): Float32Array => {
  const { tiles, isWall, isRoof, isBasin, ledges } = levels, floorOf = walkFloor(levels), shade = new Float32Array(ROOM_SIDE * ROOM_SIDE);
  const cells = tiles.map((_, cell) => cell), floors = new Set(cells.flatMap((cell) => floorOf(cell) ?? []));
  const outer = cells.filter((cell) => isWall[cell] === 1 && tiles[cell] === null && isRoof[cell] !== 1);
  const lay = (own: readonly number[], far: Float32Array, { most, reach }: { most: number; reach: number }): void => {
    for (const cell of own) {
      const deepest = isBasin[cell] === 1 ? most * BASIN_SHADE : most;
      for (const at of cellPixels(cell)) shade[at] = Math.max(shade[at] ?? 0, deepest * Math.max(0, 1 - (far[at] ?? Infinity) / reach) ** 2);
    }
  };
  const over = (low: number, high: number): void => {
    const faces = ledges.filter((ledge) => ledge.low === low && ledge.high === high).map(({ cell }) => cell).filter((cell) => tiles[cell] === 'cliff');
    const above = [...faces, ...cells.filter((cell) => floorOf(cell) === high)], floor = cells.filter((cell) => floorOf(cell) === low);
    const reach = OVERHANG.reach + OVERHANG.wider * (high - low), most = Math.min(OVERHANG.most, OVERHANG.least + OVERHANG.darker * (high - low));
    lay(floor, farFrom(faces.length > 0 ? [...above, ...outer] : above), { most, reach });
    if (faces.length > 0) lay(faces, farFrom(floor), { most: most * FACE_SHADE, reach });
  };
  for (const low of floors) for (const high of floors) if (high - low >= LOWEST_LEDGE) over(low, high);
  return shade;
};

export { overhangShade };
