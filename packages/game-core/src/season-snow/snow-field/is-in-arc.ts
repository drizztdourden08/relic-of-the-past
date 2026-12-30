/* @layer bridge-wasm @kind logic */
import { FULL_TURN } from './snow-field.constants';
import type { Swing } from './snow-field.type';

const isInArc = (across: number, down: number, { angle, arc }: Swing): boolean => {
  if (arc >= FULL_TURN) return true;
  const turn = Math.atan2(down, across) - angle;
  return Math.abs(Math.atan2(Math.sin(turn), Math.cos(turn))) <= arc / 2;
};

export { isInArc };
