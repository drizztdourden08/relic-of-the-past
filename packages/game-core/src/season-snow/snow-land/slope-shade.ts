/* @layer bridge-wasm @kind logic */
import { RIM_SHADE, ROOF, SLOPE, SLOPE_SHADE } from './snow-depth.constants';
import { SORT } from './snow-land.constants';
import type { SnowDraft, SteadyLeans } from './snow-land.type';
import { riseAt } from './rise-at';
import { valueAt } from './value-at';

const leanShade = (across: number, down: number): number => {
  if (Math.hypot(across, down) <= SLOPE.lean) return 0;
  if (Math.abs(across) > SLOPE.aside) return across > 0 ? SLOPE_SHADE.right : SLOPE_SHADE.left;
  return down > SLOPE.down ? SLOPE_SHADE.front : SLOPE_SHADE.back;
};

const isSamePiece = ({ sorts, scene }: SnowDraft, cell: number, near: number): boolean =>
  sorts[near] === SORT.raised && Math.abs(riseAt(scene, near) - riseAt(scene, cell)) < SLOPE.step;

const turnShade = (draft: SnowDraft, leans: SteadyLeans, cell: number): number => {
  const { width } = draft, across = valueAt(leans.across, cell), down = valueAt(leans.down, cell);
  const turns = (near: number): boolean => {
    const nearAcross = valueAt(leans.across, near), isSameSide = nearAcross * across > SLOPE.aside ** 2, aside = isSameSide ? 0 : nearAcross - across;
    return isSamePiece(draft, cell, near) && Math.hypot(aside, valueAt(leans.down, near) - down) > SLOPE.turn;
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

const slopeShade = (draft: SnowDraft, leans: SteadyLeans, cell: number): number => {
  const { sorts, scene } = draft;
  if (sorts[cell] !== SORT.raised) return 0;
  const isRoof = riseAt(scene, cell) >= ROOF.rise && isInner(draft, cell);
  return leanShade(valueAt(leans.across, cell), valueAt(leans.down, cell)) + (isRoof ? turnShade(draft, leans, cell) : 0) + sideShade(draft, cell);
};

export { slopeShade };
