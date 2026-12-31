/* @layer bridge-wasm @kind logic */
import { RIM_SHADE, ROOF, SLOPE, SLOPE_SHADE } from './snow-depth.constants';
import { SORT } from './snow-land.constants';
import type { SnowDraft } from './snow-land.type';
import { leanAt } from './lean-at';
import { riseAt } from './rise-at';

const leanShade = (across: number, down: number): number => {
  if (Math.hypot(across, down) <= SLOPE.lean) return 0;
  if (Math.abs(across) > SLOPE.aside) return across > 0 ? SLOPE_SHADE.right : SLOPE_SHADE.left;
  return down > SLOPE.down ? SLOPE_SHADE.front : SLOPE_SHADE.back;
};

const isSamePiece = ({ sorts, scene }: SnowDraft, cell: number, near: number): boolean =>
  sorts[near] === SORT.raised && Math.abs(riseAt(scene, near) - riseAt(scene, cell)) < SLOPE.step;

const turnShade = (draft: SnowDraft, cell: number): number => {
  const { width, scene } = draft, [across, down] = leanAt(scene, cell);
  const turns = (near: number): boolean => {
    const [nearAcross, nearDown] = leanAt(scene, near);
    return isSamePiece(draft, cell, near) && Math.hypot(nearAcross - across, nearDown - down) > SLOPE.turn;
  };
  if (turns(cell + 1) || turns(cell + width)) return RIM_SHADE.ridge;
  return turns(cell - width) || turns(cell - 1) ? RIM_SHADE.foot : 0;
};

const sideShade = (draft: SnowDraft, cell: number): number => {
  const { width } = draft, x = cell % width;
  if (x > 0 && !isSamePiece(draft, cell, cell - 1)) return RIM_SHADE.left;
  if (x < width - 1 && !isSamePiece(draft, cell, cell + 1)) return RIM_SHADE.right;
  return x < width - 2 && !isSamePiece(draft, cell, cell + 2) ? RIM_SHADE.nearRight : 0;
};

const isInner = ({ width, height }: SnowDraft, cell: number): boolean => {
  const x = cell % width, y = Math.floor(cell / width), { border } = RIM_SHADE;
  return x >= border && x < width - border && y >= border && y < height - border;
};

const slopeShade = (draft: SnowDraft, cell: number): number => {
  const { sorts, scene } = draft;
  if (sorts[cell] !== SORT.raised) return 0;
  const isRoof = riseAt(scene, cell) >= ROOF.rise && isInner(draft, cell);
  return leanShade(...leanAt(scene, cell)) + (isRoof ? turnShade(draft, cell) : 0) + sideShade(draft, cell);
};

export { slopeShade };
