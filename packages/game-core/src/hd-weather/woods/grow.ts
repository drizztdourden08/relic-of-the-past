/* @layer bridge-wasm @kind logic */
import type { Growing, InSteps } from './woods.type';
import { LOOK_EVERY } from './woods.constants';

const grow = <T>(now: Growing<T>, area: number, begin: () => InSteps<T> | null): T | null => {
  if (now.area !== area) Object.assign(now, { area, next: null, found: null, sinceLook: LOOK_EVERY });
  now.sinceLook += 1;
  if (!now.next && now.sinceLook >= LOOK_EVERY) Object.assign(now, { next: begin(), sinceLook: 0 });
  const found = now.next?.() ?? null;
  if (found) Object.assign(now, { found, next: null, sinceLook: Number.NEGATIVE_INFINITY });
  return now.found;
};

export { grow };
