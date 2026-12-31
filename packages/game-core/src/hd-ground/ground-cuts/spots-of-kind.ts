/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { CellBox, GroundKinds } from '../ground-kinds';
import { MIDDLE, PROBES, SPOT_PX } from './ground-cuts.constants';
import type { CutSpot } from './ground-cuts.type';

const spotsOfKind = ({ kinds, width }: GroundKinds, { left, top, right, bottom }: CellBox, kind: number): CutSpot[] => {
  const spots: CutSpot[] = [], first = (cell: number): number => Math.floor(cell * TILE_PX / SPOT_PX) * SPOT_PX;
  const isKind = (x: number, y: number): boolean => PROBES.some(([over, down]) => kinds[(y + down) * width + x + over] === kind);
  for (let y = first(top); y < bottom * TILE_PX; y += SPOT_PX) {
    for (let x = first(left); x < right * TILE_PX; x += SPOT_PX) if (isKind(x, y)) spots.push({ x: x + MIDDLE, y: y + MIDDLE });
  }
  return spots;
};

export { spotsOfKind };
