/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { farFrom } from './far-from';
import { BASIN_SHADE, FACE_SHADE, LOWEST_LEDGE, OVERHANG, ROOM_SIDE, ROOM_TILES } from './room-scene.constants';
import type { RoomLevels } from './room-scene.type';

const overhangShade = ({ tiles, isStanding, isWall, isRoof, isBasin, ledges }: RoomLevels): Float32Array => {
  const shade = new Float32Array(ROOM_SIDE * ROOM_SIDE);
  const floorOf = (cell: number): number | null => {
    const tile = tiles[cell];
    return typeof tile === 'number' && isStanding[cell] !== 1 && isRoof[cell] !== 1 ? tile : null;
  };
  const cells = tiles.map((_, cell) => cell), floors = new Set(cells.flatMap((cell) => floorOf(cell) ?? []));
  const outer = cells.filter((cell) => isWall[cell] === 1 && tiles[cell] === null && isRoof[cell] !== 1);
  const lay = (own: readonly number[], far: Float32Array, { most, reach }: { most: number; reach: number }): void => {
    for (const cell of own) {
      const deepest = isBasin[cell] === 1 ? most * BASIN_SHADE : most;
      const start = Math.floor(cell / ROOM_TILES) * TILE_PX * ROOM_SIDE + (cell % ROOM_TILES) * TILE_PX;
      for (let row = start; row < start + TILE_PX * ROOM_SIDE; row += ROOM_SIDE) {
        for (let at = row; at < row + TILE_PX; at += 1) shade[at] = Math.max(shade[at] ?? 0, deepest * Math.max(0, 1 - (far[at] ?? Infinity) / reach) ** 2);
      }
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
