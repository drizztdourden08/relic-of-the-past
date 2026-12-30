/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { CellBox, GroundKinds } from '../ground-kinds';
import { SPOT_PX } from './ground-cuts.constants';
import type { CutSpot } from './ground-cuts.type';

const MIDDLE = SPOT_PX / 2;

const spotsOfKind = ({ kinds, width }: GroundKinds, { left, top, right, bottom }: CellBox, kind: number): CutSpot[] => {
  const spots: CutSpot[] = [], first = (cell: number): number => Math.floor(cell * TILE_PX / SPOT_PX) * SPOT_PX;
  const isKind = (x: number, y: number): boolean => [[2, 2], [5, 9], [9, 5], [13, 13]].some(([over = 0, down = 0]) => kinds[(y + down) * width + x + over] === kind);
  for (let y = first(top); y < bottom * TILE_PX; y += SPOT_PX) {
    for (let x = first(left); x < right * TILE_PX; x += SPOT_PX) if (isKind(x, y)) spots.push({ x: x + MIDDLE, y: y + MIDDLE });
  }
  return spots;
};

export { spotsOfKind };
