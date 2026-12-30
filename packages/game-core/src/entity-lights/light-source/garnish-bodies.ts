/* @layer bridge-wasm @kind logic */
import type { EntityLight } from '../../entity-light-types';
import type { LightPart, LightParts } from '../light-parts';
import { LARGE_PX, NEAR_PX } from './garnish-bodies.constants';
import { GARNISH, GARNISH_SLOTS } from './light-source.constants';
import type { Body } from './light-source.type';

const placeOf = ({ memory, left, top }: LightParts, slot: number): { x: number; y: number } => {
  const word = (low: number, high: number): number => (memory[low + slot] ?? 0) | (memory[high + slot] ?? 0) << 8;
  return { x: word(GARNISH.xLow, GARNISH.xHigh) - left, y: word(GARNISH.yLow, GARNISH.yHigh) - top - LARGE_PX };
};

const isNear = (part: LightPart, x: number, y: number): boolean => Math.abs(part.x - x) < NEAR_PX && Math.abs(part.y - y) < NEAR_PX;

const garnishBodies = (entities: readonly EntityLight[], frame: LightParts, loose: readonly LightPart[]): Body[] => {
  const asked = entities.filter(({ cast }) => cast === 'garnish');
  if (asked.length === 0) return [];
  return Array.from({ length: GARNISH_SLOTS }, (_, slot) => slot).flatMap((slot) => {
    const type = frame.memory[GARNISH.type + slot] ?? 0;
    const own = asked.filter(({ types }) => type !== 0 && types.includes(type));
    if (own.length === 0) return [];
    const { x, y } = placeOf(frame, slot);
    const parts = loose.filter((part) => isNear(part, x, y));
    return own.map((light) => ({ key: `garnish-${slot}-${light.id}`, light, slot, carrier: 0, ground: y + LARGE_PX, parts }));
  });
};

export { garnishBodies };
