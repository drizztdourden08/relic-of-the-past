/* @layer bridge-wasm @kind logic */
import { pictureMark } from '../ground-surfaces';
import { caveWallOf, WALL } from '../ground-walls';
import type { GroundParts } from '../ground-surfaces';
import { FLOOR, INK_MASK, KNOWN_FLOORS, ROW_INKS } from './room-floors.constants';
import type { FloorPicture } from './room-floors.type';

const floorOf = (entries: Uint8Array, { hasGrass, hasStone, hasWalls }: GroundParts): FloorPicture => {
  const row = Math.floor((entries[0] ?? 0) / ROW_INKS), isOneRow = entries.every((ink) => Math.floor(ink / ROW_INKS) === row);
  const mark = isOneRow ? pictureMark(entries.map((ink) => ink & INK_MASK)) : '', found = KNOWN_FLOORS.get(mark) ?? FLOOR.none;
  const isWanted = found === FLOOR.earth ? hasGrass : hasStone;
  return { entries, wall: hasWalls ? caveWallOf(mark) : WALL.none, floor: isWanted ? found : FLOOR.none, row };
};

export { floorOf };
