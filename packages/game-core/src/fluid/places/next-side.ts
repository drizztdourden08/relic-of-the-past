/* @layer bridge-wasm @kind logic */
import type { SideChoice, SideNow } from './room-sides.type';
import { SIDE_STATE } from './room-sides.constants';

const nextSide = (sides: readonly SideNow[], { has, isRefused, mayLoadAhead }: SideChoice): number => {
  const seen = sides.findIndex(({ state }, side) => state === SIDE_STATE.wanted && !isRefused(side));
  if (seen >= 0 || !mayLoadAhead) return seen;
  return sides.findIndex(({ state }, side) => state === SIDE_STATE.near && !has(side) && !isRefused(side));
};

export { nextSide };
