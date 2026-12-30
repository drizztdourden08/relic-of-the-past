/* @layer bridge-wasm @kind logic */
import { isSplashColor } from './is-splash-color';
import { LINK, SPRITE_LAYER, STRIPPED } from './water-life.constants';
import type { Body, LifeFrame, StampLayer } from './water-life.type';

const stripSplashes = ({ mask, entries }: LifeFrame, bodies: readonly Body[], { data }: StampLayer): void => {
  const whirls = new Set(bodies.filter(({ isWhirl }) => isWhirl).map(({ number }) => number));
  const owners = new Set([0, ...bodies.filter(({ isBlue, cast }) => !isBlue || cast.kind === LINK).map(({ number }) => number)]);
  for (let at = 0; at < mask.length; at += 2) {
    if (mask[at] !== SPRITE_LAYER) continue;
    const number = mask[at + 1] ?? 0;
    if (whirls.has(number) || (owners.has(number) && isSplashColor(entries[at] ?? 0))) data[at / 2] = STRIPPED;
  }
};

export { stripSplashes };
