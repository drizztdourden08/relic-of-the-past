/* @layer bridge-wasm @kind logic */
import { isSplashColor } from './is-splash-color';
import { LINK, SPRITE_LAYER, STRIPPED, STROKE_VIOLET, STROKE_WHITE } from './water-life.constants';
import type { Body, LifeFrame, StampLayer } from './water-life.type';

const isFoam = (entries: Uint8Array, at: number, width: number): boolean => {
  const beside = [at - 2, at + 2, at - width * 2, at + width * 2].filter((there) => entries[there] === STROKE_WHITE || entries[there] === STROKE_VIOLET);
  return beside.length > 1;
};

const stripSplashes = ({ mask, entries, width }: LifeFrame, bodies: readonly Body[], { data }: StampLayer): void => {
  const whirls = new Set(bodies.filter(({ isWhirl }) => isWhirl).map(({ number }) => number));
  const owners = new Set([0, ...bodies.filter(({ isBlue, isSplash, cast }) => isSplash || !isBlue || cast.kind === LINK).map(({ number }) => number)]);
  const swimmer = bodies.find(({ cast, depth }) => cast.kind === LINK && depth === 'deep')?.number ?? 0;
  const isStroke = (at: number): boolean => mask[at + 1] === swimmer && (entries[at] === STROKE_VIOLET || (entries[at] === STROKE_WHITE && isFoam(entries, at, width)));
  for (let at = 0; at < mask.length; at += 2) {
    if (mask[at] !== SPRITE_LAYER) continue;
    const number = mask[at + 1] ?? 0;
    if (whirls.has(number) || (owners.has(number) && isSplashColor(entries[at] ?? 0)) || (swimmer > 0 && isStroke(at))) data[at / 2] = STRIPPED;
  }
};

export { stripSplashes };
