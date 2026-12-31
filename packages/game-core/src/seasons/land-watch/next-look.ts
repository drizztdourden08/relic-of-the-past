/* @layer bridge-wasm @kind logic */
import { LOOK_EVERY_PICTURES } from './land-watch.constants';
import type { WatchState } from './land-watch.type';

const nextLook = (now: WatchState, played: number, isKnown: (area: number) => boolean): { area: number; isMissing: boolean } | null => {
  const all = [played, ...now.ahead], missing = all.find((area) => !isKnown(area));
  if (missing === undefined && now.sinceLook < LOOK_EVERY_PICTURES) return null;
  now.sinceLook = 0;
  now.turn += 1;
  if (missing !== undefined) return { area: missing, isMissing: true };
  return { area: now.turn % 2 === 0 ? played : all[Math.floor(now.turn / 2) % all.length] ?? played, isMissing: false };
};

export { nextLook };
