/* @layer bridge-wasm @kind logic */
import { isSplashColor } from './is-splash-color';
import { BLUE_BODY_SHARE, SPRITE_LAYER } from './water-life.constants';
import type { LifeFrame } from './water-life.type';

const blueCasts = ({ mask, entries }: Pick<LifeFrame, 'mask' | 'entries'>): ReadonlySet<number> => {
  const all = new Map<number, number>(), blue = new Map<number, number>();
  for (let at = 0; at < mask.length; at += 2) {
    if (mask[at] !== SPRITE_LAYER) continue;
    const number = mask[at + 1] ?? 0;
    all.set(number, (all.get(number) ?? 0) + 1);
    if (isSplashColor(entries[at] ?? 0)) blue.set(number, (blue.get(number) ?? 0) + 1);
  }
  return new Set([...blue].filter(([number, count]) => number > 0 && count >= (all.get(number) ?? 0) * BLUE_BODY_SHARE).map(([number]) => number));
};

export { blueCasts };
