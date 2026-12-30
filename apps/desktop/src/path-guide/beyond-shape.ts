/* @layer renderer-lib @kind logic */
import type { RibbonPoint } from '@rotp/game-core';
import type { LegShape, PathLeg } from './path-guide.type';
import { pointOf } from './point-of';

const beyondShape = ({ beyond, workAt }: PathLeg, origin: RibbonPoint): LegShape | null => {
  const points = beyond.map((spot) => pointOf(spot, origin));
  const [first] = points;
  return workAt === null && first && points.length > 1 ? { points, whirls: [{ ...first, isQuiet: false }] } : null;
};

export { beyondShape };
