/* @layer bridge-wasm @kind logic */
import { layersReady } from '../../../fluid/place-tiles';
import type { Rect } from '../../joined-land';
import { rectGrown, rectHolds, rectShared } from '../../joined-land';
import { bakeLamps } from '../bake-lamps';
import type { Renderer } from '../renderer-state.type';
import type { LightFrame, SunLight } from '../renderer.type';
import { LEAST_LIT, LIT_AHEAD } from './joined-slot.constants';
import { lightJoined } from './light-joined';
import type { JoinedSlot } from './joined-slot.type';
import { seenOf } from './seen-of';

const lampsOver = (renderer: Renderer, slot: JoinedSlot, hour: number, seen: Rect): void => {
  const { scene, lit } = slot;
  if (!scene) return;
  const whole: Rect = { left: 0, top: 0, right: scene.width, bottom: scene.height }, needed = rectShared(rectGrown(seen, LEAST_LIT), whole);
  const isKnown = lit.lamps !== null && needed !== null && rectHolds(lit.lamps, needed) && slot.changed.length === 0;
  const part = isKnown ? lit.lamps : rectShared(rectGrown(seen, LIT_AHEAD), whole);
  if (!part) return;
  if (!isKnown) slot.baked.lamps = '';
  bakeLamps(renderer, slot, hour, part);
  lit.lamps = part;
};

const followJoined = (renderer: Renderer, slot: JoinedSlot, frame: LightFrame, sun: SunLight): void => {
  const seen = seenOf(frame);
  lampsOver(renderer, slot, frame.clock.hour, seen);
  lightJoined(renderer, slot, sun, { seen, into: 'light' });
  if (slot.changed.length > 0) slot.lit.flash = null;
  slot.changed = [];
  if (!slot.isInside) layersReady.set('lightLaid', () => slot.waiting.length === 0);
};

export { followJoined };
