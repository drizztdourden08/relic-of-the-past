/* @layer bridge-wasm @kind logic */
import { rectAround, rectGrown, rectHolds, rectShared, rectsWithout } from '../../joined-land';
import type { Rect } from '../../joined-land';
import { runSky } from '../run-sky';
import type { Renderer } from '../renderer-state.type';
import type { SunLight } from '../renderer.type';
import { LEAST_LIT, LIT_AHEAD, RAY_REACH } from './joined-slot.constants';
import type { JoinedSlot, SkyLayer } from './joined-slot.type';

const lightJoined = (renderer: Renderer, slot: JoinedSlot, sun: SunLight, { seen, into }: { seen: Rect; into: SkyLayer }): void => {
  const { scene, lit, baked } = slot, key = [...sun.flat, sun.softness, renderer.quality].join();
  if (!scene) return;
  if (baked[into] !== key) lit[into] = null;
  baked[into] = key;
  const whole: Rect = { left: 0, top: 0, right: scene.width, bottom: scene.height }, before = lit[into];
  const run = (part: Rect | null): void => { if (part) runSky(renderer, slot, sun, { into, part }); };
  if (before) for (const part of slot.changed) run(rectShared(rectGrown(part, RAY_REACH), before));
  const needed = rectShared(rectGrown(seen, LEAST_LIT), whole);
  if (!needed || (before && rectHolds(before, needed))) return;
  const wanted = rectShared(rectGrown(seen, LIT_AHEAD), whole) ?? needed, next = before && rectShared(before, wanted) ? rectAround(before, wanted) : wanted;
  for (const part of rectsWithout(next, before)) run(part);
  lit[into] = next;
};

export { lightJoined };
