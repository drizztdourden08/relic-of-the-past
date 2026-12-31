/* @layer bridge-wasm @kind logic */
import { driftNoise } from '../drift-noise';
import { valueAt } from '../value-at';
import { LEDGE } from './snow-things.constants';
import type { ThingColumn } from './snow-things.type';

const isLedgeAt = ({ light, width }: { light: Float32Array; width: number }, cell: number): boolean => {
  const own = valueAt(light, cell);
  return own > LEDGE.light && own - valueAt(light, cell + width) > LEDGE.step && own >= valueAt(light, cell - width) - LEDGE.slack;
};

const layLedge = ({ work: { draft, rules }, found, profile: { tops, low }, x }: ThingColumn, y: number, cell: number): void => {
  const isFree = y - valueAt(tops, x) > LEDGE.below && y < low - LEDGE.above && isLedgeAt(draft, cell);
  const isLedge = isFree && driftNoise(found.x + x + draft.home[0], found.y + y + draft.home[1], LEDGE.size, LEDGE.turn) > LEDGE.least;
  rules.lay(cell, isLedge ? LEDGE.depth : 0);
};

export { layLedge };
