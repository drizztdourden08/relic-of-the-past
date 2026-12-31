/* @layer bridge-wasm @kind logic */
import { BESIDE, FLOOR_REPEATS, LIKE_FLOOR } from './room-scene.constants';
import type { Ledge, RoomLevels } from './room-scene.type';
import { walkFloor } from './walk-floor';

const drawnFloors = (ledges: readonly Ledge[], levels: RoomLevels, pictures: readonly string[]): Ledge[] => {
  const floorOf = walkFloor(levels);
  const colorsOf = (cell: number): string[] => pictures[cell]?.split(',') ?? [];
  const isLike = (cell: number, floor: number): boolean => {
    const colors = colorsOf(floor);
    return colorsOf(cell).filter((color, at) => color === colors[at]).length >= LIKE_FLOOR;
  };
  const drawn = new Set(ledges.filter(({ cell, low }) => FLOOR_REPEATS.some((step) => floorOf(cell + step) === low && isLike(cell, cell + step))).map(({ cell }) => cell));
  const isThin = ({ cell, low, high }: Ledge): boolean => BESIDE.some((step) => floorOf(cell + step) === low && floorOf(cell - step) === high);
  return ledges.filter((ledge) => drawn.has(ledge.cell) || (isThin(ledge) && BESIDE.some((step) => drawn.has(ledge.cell + step))));
};

export { drawnFloors };
