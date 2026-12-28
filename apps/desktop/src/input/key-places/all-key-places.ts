/* @layer renderer-lib @kind logic */
import { capOfTarget } from './cap-of-target';
import { KEY_ROWS, TALL_KEYS } from './key-places.constants';
import type { KeyPlace, KeyRowDef } from './key-places.type';
import { targetOfCode } from './target-of-code';

const placesOf = ({ x: start, y, keys }: KeyRowDef): KeyPlace[] => {
  let x = start;
  return keys.split(' ').flatMap((entry) => {
    const [code = '', width = '1'] = entry.split(':');
    const target = targetOfCode(code);
    const place = { code, x, y, w: Number(width), h: TALL_KEYS.has(code) ? 2 : 1 };
    x += place.w;
    return target ? [{ ...place, target, cap: capOfTarget(target) }] : [];
  });
};

const ALL_KEY_PLACES: ReadonlyMap<string, KeyPlace> = new Map(KEY_ROWS.flatMap(placesOf).map((place) => [place.code, place]));

export { ALL_KEY_PLACES };
