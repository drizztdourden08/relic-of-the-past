/* @layer bridge-wasm @kind logic */
import { SEEN_BESIDE, WAIT_PX } from './joined-land.constants';
import type { Rect, WindowWish } from './joined-land.type';
import { rectGrown } from './rect-grown';
import { rectHolds } from './rect-holds';
import { windowOver } from './window-over';

const windowInTime = (now: { window: Rect | null; wished: Rect | null }, seen: Rect, { reach, world, isReady }: WindowWish): Rect => {
  const wished = windowOver(seen, reach, now.window, world), { window, wished: before } = now;
  if (!window || wished === window) return wished;
  now.wished = before && windowOver(seen, reach, before, world) === before ? before : wished;
  const canWait = rectHolds(window, rectGrown(seen, Math.max(0, SEEN_BESIDE[reach] - WAIT_PX)));
  return isReady(now.wished) || !canWait ? now.wished : window;
};

export { windowInTime };
