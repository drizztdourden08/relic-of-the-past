/* @layer bridge-wasm @kind logic */
import { rectAround, rectGrown, rectHolds, rectShared, rectsWithout } from '../../joined-land';
import type { Rect } from '../../joined-land';
import { runSky } from '../run-sky';
import type { Renderer } from '../renderer-state.type';
import type { SunLight } from '../renderer.type';
import { inBands } from './in-bands';
import { BAND_PX, BANDS_PER_PICTURE, LEAST_LIT, LIT_AHEAD, RAY_REACH } from './joined-slot.constants';
import type { JoinedSlot, SkyLayer } from './joined-slot.type';
import { noteChange } from './note-change';

const litNext = (before: Rect | null, wanted: Rect): Rect => (before && rectShared(before, wanted) ? rectAround(before, wanted) : wanted);

const queueBand = (waiting: Rect[], band: Rect): void => {
  const at = waiting.findIndex((other) => rectShared(other, band) && Math.max(other.bottom, band.bottom) - Math.min(other.top, band.top) <= BAND_PX);
  const known = waiting[at];
  if (known) waiting[at] = rectAround(known, band);
  else waiting.push(band);
};

const lightAgain = (slot: JoinedSlot, before: Rect | null, seen: Rect, run: (part: Rect) => void): void => {
  const waiting = before ? [...slot.waiting] : [];
  if (before) for (const part of slot.changed) {
    const dirty = rectShared(rectGrown(part, RAY_REACH), before);
    if (!dirty) continue;
    for (const band of inBands(dirty)) queueBand(waiting, band);
  }
  if (waiting.length > BANDS_PER_PICTURE) {
    const rank = (band: Rect): number => {
      if (!rectShared(band, seen)) return 2;
      return slot.changed.some((part) => rectShared(part, band)) ? 0 : 1;
    };
    waiting.sort((one, other) => rank(one) - rank(other));
  }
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
  if (into === 'light') lightAgain(slot, before, seen, run);
  const needed = rectShared(rectGrown(seen, LEAST_LIT), whole);
  if (!needed || (before && rectHolds(before, needed))) return;
  const wanted = rectShared(rectGrown(seen, LIT_AHEAD), whole) ?? needed, next = litNext(before, wanted);
  for (const part of rectsWithout(next, before)) run(part);
  lit[into] = next;
};

export { lightJoined };
