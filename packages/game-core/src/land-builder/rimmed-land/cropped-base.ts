/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { GroundBase } from '../../shadow-casting/height-scene';
import { cropper } from './cropper';
import { RIM_TILES } from './rimmed-land.constants';

const croppedBase = ({ tiles, heights, plan, faces, normalX, normalY }: GroundBase, width: number, size: number): GroundBase => {
  const cut = cropper(width, size), cols = width / TILE_PX, own = size / TILE_PX;
  return {
    tiles: Array.from({ length: own * own }, (_, cell) => tiles[(Math.floor(cell / own) + RIM_TILES) * cols + (cell % own) + RIM_TILES] ?? null),
    heights: cut(heights, 1), plan: cut(plan, 1), faces: faces && cut(faces, 1), normalX: cut(normalX, 1), normalY: cut(normalY, 1),
  };
};

export { croppedBase };
