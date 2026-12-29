/* @layer renderer-lib @kind logic */
import type { RibbonPoint, RibbonWhirl } from '@rotp/game-core';
import { CELL_LIFT, CELL_PX, EXIT_PX, FEET_DOWN, FEET_RIGHT, WALK_STEPS } from './path-guide.constants';
import type { LegShape, PathLeg, PathSpot } from './path-guide.type';

const pointOf = ({ row, column }: PathSpot, origin: RibbonPoint): RibbonPoint => ({
  x: origin.x + column * CELL_PX + FEET_RIGHT,
  y: origin.y + row * CELL_PX - CELL_LIFT + FEET_DOWN,
});

const throughDoor = (last: RibbonPoint, { end, walk }: PathLeg): RibbonPoint[] => {
  const step = end === 'door' && walk !== null ? WALK_STEPS[walk] : undefined;
  return step ? [{ x: last.x + step[0] * EXIT_PX, y: last.y + step[1] * EXIT_PX }] : [];
};

const cutOf = ({ hiddenAt, workAt }: PathLeg, stopsAtHidden: boolean): number | null => {
  const cuts = [stopsAtHidden ? hiddenAt : null, workAt].filter((at) => at !== null);
  return cuts.length > 0 ? Math.min(...cuts) : null;
};

const legShape = (leg: PathLeg, origin: RibbonPoint, stopsAtHidden: boolean): LegShape | null => {
  const cut = cutOf(leg, stopsAtHidden);
  const isCut = cut !== null;
  const points = leg.cells.slice(0, cut ?? leg.cells.length).map((spot) => pointOf(spot, origin));
  const last = points.at(-1);
  if (!last || points.length < 2) return null;
  const jumps: RibbonWhirl[] = leg.jumps
    .flatMap((at) => points[at] ?? [])
    .map((point) => ({ ...point, isQuiet: false }));
  const end: RibbonWhirl = { ...last, isQuiet: isCut || leg.end !== 'jump' };
  return { points: isCut ? points : [...points, ...throughDoor(last, leg)], whirls: [...jumps, end] };
};

export { legShape };
