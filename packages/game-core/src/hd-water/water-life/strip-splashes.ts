/* @layer bridge-wasm @kind logic */
import { isSplashColor } from './is-splash-color';
import { isStroke } from './is-stroke';
import { LINK, SPRITE_LAYER, STRIPPED } from './water-life.constants';
import type { Body, LifeFrame, StampLayer } from './water-life.type';

const numbersOf = (bodies: readonly Body[], isMeant: (body: Body) => boolean): Set<number> => new Set(bodies.filter(isMeant).map(({ number }) => number));

const stripSplashes = ({ mask, entries, width, shown }: LifeFrame, bodies: readonly Body[], { data }: StampLayer): void => {
  const whirls = numbersOf(bodies, ({ isWhirl }) => isWhirl && shown.hasStill);
  const owners = numbersOf(bodies, ({ isBlue, isSplash, cast }) => (isSplash ? shown.hasSplashes : shown.hasWake && (!isBlue || cast.kind === LINK)));
  if (shown.hasSplashes) owners.add(0);
  const swimmers = numbersOf(bodies, ({ cast, depth }) => shown.hasWake && cast.kind === LINK && depth === 'deep');
  for (let at = 0; at < mask.length; at += 2) {
    if (mask[at] !== SPRITE_LAYER) continue;
    const number = mask[at + 1] ?? 0;
    const isOld = whirls.has(number) || (owners.has(number) && isSplashColor(entries[at] ?? 0)) || (swimmers.has(number) && isStroke(entries, at, width));
    if (isOld) data[at / 2] = STRIPPED;
  }
};

export { stripSplashes };
