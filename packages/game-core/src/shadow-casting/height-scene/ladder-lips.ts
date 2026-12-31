/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { fadeLips } from './fade-lips';
import { LIP_CELLS } from './height-scene.constants';
import type { GroundBase } from './height-scene.type';
import { stairCells } from './stair-cells';
import { wallLip } from './wall-lip';

const ladderLips = (area: AreaPixels, base: GroundBase): GroundBase => {
  const { cols, width } = area, { tiles } = base, { isStair } = stairCells(area, tiles);
  const beside = tiles.flatMap((_, cell) => {
    if (!isStair(cell) || isStair(cell - cols)) return [];
    const first = cell - (cell % cols), from = Math.max(first, cell - LIP_CELLS), to = Math.min(first + cols - 1, cell + LIP_CELLS);
    return Array.from({ length: to - from + 1 }, (__, at) => from + at);
  });
  const lips = [...new Set(beside)].filter((cell) => tiles[cell] === 'cliff' && cell >= cols);
  if (lips.length === 0 || !base.faces) return base;
  const tops = lips.flatMap((cell) => Array.from({ length: TILE_PX }, (_, at) => Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX + at));
  const laid = { ...base, heights: base.heights.slice(), normalX: base.normalX.slice(), normalY: base.normalY.slice(), faces: base.faces.slice() };
  for (const top of tops) wallLip(laid, base.faces, { top, width });
  return fadeLips(area, laid, tops.flatMap((top) => Array.from({ length: TILE_PX }, (_, row) => top + row * width)));
};

export { ladderLips };
