/* @layer package @kind logic */
import type { FindSample, FindWatch, WatchedFind } from './find-watch.type';
import { HELD_MS, SAFE_MS } from './found.constants';
import { isInReach } from './is-in-reach';
import { samePlace } from './same-place';

const nextFindWatch = (watch: FindWatch, { rules, hider, seeker, at }: FindSample): WatchedFind => {
  const { place } = hider;
  const { hiderPlace } = watch;
  const hasMoved = hiderPlace !== null && place.firm && (!hiderPlace.firm || !samePlace(hiderPlace, place));
  const safeUntil = hasMoved ? at + SAFE_MS : watch.safeUntil;
  const isOpen = (safeUntil === null || at >= safeUntil) && isInReach(rules, hider, seeker);
  const nearSince = isOpen ? watch.nearSince ?? at : null;
  return { watch: { hiderPlace: place, safeUntil, nearSince }, isFound: nearSince !== null && at - nearSince >= HELD_MS };
};

export { nextFindWatch };
