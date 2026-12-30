/* @layer bridge-wasm @kind logic */
import { TURN_MS, WHOLE_TURN } from './light-source.constants';
import type { Burning } from './light-source.type';

const turnTo = (from: Burning['way'], to: Burning['way'], elapsed: number): Burning['way'] => {
  if (!from || !to) return to ?? from;
  const start = Math.atan2(from[1], from[0]), turn = Math.atan2(to[1], to[0]) - start;
  const nearest = turn - Math.round(turn / WHOLE_TURN) * WHOLE_TURN;
  const angle = start + nearest * (1 - Math.exp(-elapsed / TURN_MS));
  return [Math.cos(angle), Math.sin(angle)];
};

export { turnTo };
