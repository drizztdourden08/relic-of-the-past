/* @layer bridge-wasm @kind logic */
import type { Growing, InSteps } from './woods.type';
import { LOOK_EVERY, LOOKS } from './woods.constants';

const grow = <T>(now: Growing<T>, land: string, begin: () => InSteps<T> | null): T | null => {
  if (now.land !== land) Object.assign(now, { land, next: null, found: null, sinceLook: LOOK_EVERY, looks: 0 });
  now.sinceLook += 1;
  if (!now.next && now.looks < LOOKS && now.sinceLook >= LOOK_EVERY) Object.assign(now, { next: begin(), sinceLook: 0 });
  const found = now.next?.() ?? null;
  if (found) Object.assign(now, { found, next: null, sinceLook: 0, looks: now.looks + 1 });
  return now.found;
};

export { grow };
