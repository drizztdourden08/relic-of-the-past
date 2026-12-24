/* @layer bridge-wasm @kind logic */
import { overworldScreenOf } from '@rotp/game-core';
import { AREA_SCREENS, QUARTER_STEPS } from './hand-play.constants';
import type { HandAreaQuery } from './hand-play.type';

const areaQuarters = ({ indoors, index, world, isLarge }: HandAreaQuery): { own: number; others: number[] } => {
  const own = indoors ? index : overworldScreenOf(world, index);
  const all = QUARTER_STEPS.map((step) => index + step);
  const isSplit = !indoors && isLarge && index < AREA_SCREENS && all.includes(own);
  return { own, others: isSplit ? all.filter((screenIndex) => screenIndex !== own) : [] };
};

export { areaQuarters };
