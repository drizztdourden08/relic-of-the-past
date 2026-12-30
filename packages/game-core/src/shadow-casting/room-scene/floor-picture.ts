/* @layer bridge-wasm @kind logic */
import { colorsBeside } from './colors-beside';
import { FLOOR_PATTERN, FLOOR_VOTES, QUARTER_TILES, ROOM_TILES } from './room-scene.constants';
import type { RoomFloor } from './room-scene.type';

const partOf = (at: number): number => Math.floor(at / QUARTER_TILES);

const alikeCells = (isFloor: Uint8Array, cell: number): number[] => {
  const col = cell % ROOM_TILES, row = Math.floor(cell / ROOM_TILES), found: number[] = [];
  for (let y = row % FLOOR_PATTERN; y < ROOM_TILES; y += FLOOR_PATTERN) {
    for (let x = col % FLOOR_PATTERN; x < ROOM_TILES; x += FLOOR_PATTERN) {
      if (partOf(y) === partOf(row) && partOf(x) === partOf(col) && isFloor[y * ROOM_TILES + x] === 1) found.push(y * ROOM_TILES + x);
    }
  }
  return found;
};

const commonest = (pictures: readonly string[]): string | null => {
  const counts = new Map<string, number>();
  for (const picture of pictures) counts.set(picture, (counts.get(picture) ?? 0) + 1);
  const most = Math.max(...counts.values());
  return pictures.find((picture) => counts.get(picture) === most) ?? null;
};

const floorPicture = (floor: RoomFloor, cell: number): string | null => {
  const { row, near } = colorsBeside(floor, cell);
  const far = (other: number): number => ((other % ROOM_TILES) - (cell % ROOM_TILES)) ** 2 + (Math.floor(other / ROOM_TILES) - Math.floor(cell / ROOM_TILES)) ** 2;
  const strange = (other: number): number =>
    floor.colorsOf(other).reduce((sum, color) => sum + 2 * Number(!row.has(color)) + Number(!near.has(color)), 0);
  const ranked = alikeCells(floor.isFloor, cell).map((other) => ({ other, strange: strange(other), far: far(other) }))
    .sort((one, two) => one.strange - two.strange || one.far - two.far || one.other - two.other);
  return commonest(ranked.filter((one) => one.strange === ranked[0]?.strange).slice(0, FLOOR_VOTES).map(({ other }) => floor.pictures[other] ?? ''));
};

export { floorPicture };
