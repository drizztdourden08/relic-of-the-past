/* @layer bridge-wasm @kind logic */
import { BLUE_BODY_SHARE, LINK, SPLASH_COLORS, SPLASH_ROW, SPRITE_LAYER, STRIPPED } from './water-life.constants';
import type { Body, LifeFrame, StampLayer } from './water-life.type';

const isSplashColor = (entry: number): boolean => entry >> 4 === SPLASH_ROW && SPLASH_COLORS.has(entry & 15);

const splashOwners = ({ mask, entries }: LifeFrame, bodies: readonly Body[]): ReadonlySet<number> => {
  const all = new Map<number, number>(), blue = new Map<number, number>();
  for (let at = 0; at < mask.length; at += 2) {
    if (mask[at] !== SPRITE_LAYER) continue;
    const number = mask[at + 1] ?? 0;
    all.set(number, (all.get(number) ?? 0) + 1);
    if (isSplashColor(entries[at] ?? 0)) blue.set(number, (blue.get(number) ?? 0) + 1);
  }
  const mine = bodies.filter(({ number, cast }) => cast.kind === LINK || (blue.get(number) ?? 0) < (all.get(number) ?? 0) * BLUE_BODY_SHARE);
  return new Set([0, ...mine.map(({ number }) => number)]);
};

const stripSplashes = (frame: LifeFrame, bodies: readonly Body[], { data }: StampLayer): void => {
  const { mask, entries } = frame;
  const whirls = new Set(bodies.filter(({ isWhirl }) => isWhirl).map(({ number }) => number)), owners = splashOwners(frame, bodies);
  for (let at = 0; at < mask.length; at += 2) {
    if (mask[at] !== SPRITE_LAYER) continue;
    const number = mask[at + 1] ?? 0;
    if (whirls.has(number) || (owners.has(number) && isSplashColor(entries[at] ?? 0))) data[at / 2] = STRIPPED;
  }
};

export { stripSplashes };
