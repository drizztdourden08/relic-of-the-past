/* @layer bridge-wasm @kind logic */
import { isFloatingGift } from './is-floating-gift';
import { LINK } from './water-life.constants';
import type { Body, LifeFrame, OldWaterOwners } from './water-life.type';

const numbersOf = (bodies: readonly Body[], isMeant: (body: Body) => boolean): Set<number> => new Set(bodies.filter(isMeant).map(({ number }) => number));

const oldWaterOwners = (bodies: readonly Body[], { hasStill, hasWake, hasSplashes }: LifeFrame['shown']): OldWaterOwners => {
  const ringed = hasWake ? numbersOf(bodies, ({ isBlue, isSplash, cast }) => !isSplash && !isFloatingGift(cast) && (!isBlue || cast.kind === LINK)) : [];
  const splashes = hasSplashes ? numbersOf(bodies, ({ isSplash }) => isSplash).add(0) : [];
  return {
    whirls: hasStill ? numbersOf(bodies, ({ isWhirl }) => isWhirl) : new Set(),
    blue: new Set([...ringed, ...splashes]),
    swimmers: hasWake ? numbersOf(bodies, ({ cast, depth }) => cast.kind === LINK && depth === 'deep') : new Set(),
  };
};

export { oldWaterOwners };
