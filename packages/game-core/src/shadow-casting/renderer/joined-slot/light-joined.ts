/* @layer bridge-wasm @kind logic */
import { rectAround, rectGrown, rectHolds, rectShared, rectsWithout } from '../../joined-land';
import type { Rect } from '../../joined-land';
import { runSky } from '../run-sky';
import type { Renderer } from '../renderer-state.type';
import type { SunLight } from '../renderer.type';
import { inBands } from './in-bands';
import { BANDS_PER_PICTURE, LEAST_LIT, LIT_AHEAD, RAY_REACH } from './joined-slot.constants';
import type { JoinedSlot, SkyLayer } from './joined-slot.type';
import { noteChange } from './note-change';

const litNext = (before: Rect | null, wanted: Rect): Rect => (before && rectShared(before, wanted) ? rectAround(before, wanted) : wanted);

const lightAgain = (slot: JoinedSlot, before: Rect | null, run: (part: Rect) => void): void => {
  const fresh = before ? slot.changed.flatMap((part) => rectShared(rectGrown(part, RAY_REACH), before) ?? []).flatMap(inBands) : [], waiting = before ? [...slot.waiting, ...fresh] : [];
  for (const part of waiting.slice(0, BANDS_PER_PICTURE)) run(part);
  slot.waiting = waiting.slice(BANDS_PER_PICTURE);
};

const lightJoined = (renderer: Renderer, slot: JoinedSlot, sun: SunLight, { seen, into }: { seen: Rect; into: SkyLayer }): void => {
  const { scene, lit, baked } = slot, key = [...sun.flat, sun.softness, renderer.quality].join();
  if (!scene) return;
  if (baked[into] !== key) lit[into] = null;
  baked[into] = key;
  const whole: Rect = { left: 0, top: 0, right: scene.width, bottom: scene.height }, before = lit[into];
  const run = (part: Rect): void => {
    runSky(renderer, slot, sun, { into, part });
    noteChange(slot, [slot.layers.light, slot.layers.shade, slot.layers.tint]);
  };
  if (into === 'light') lightAgain(slot, before, run);
  const needed = rectShared(rectGrown(seen, LEAST_LIT), whole);
  if (!needed || (before && rectHolds(before, needed))) return;
  const wanted = rectShared(rectGrown(seen, LIT_AHEAD), whole) ?? needed, next = litNext(before, wanted);
  for (const part of rectsWithout(next, before)) run(part);
  lit[into] = next;
};

export { lightJoined };
