/* @layer bridge-wasm @kind logic */
import { drawnOf } from './drawn-of';
import { CROSSING_MS, LONG_SHOWN, SEAM_STEPS } from './renderer.constants';
import type { JoinedSlot } from './joined-slot';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, LitPlace, ShownPlace } from './renderer.type';

const isDrawn = ([left, top, right, bottom]: ReturnType<typeof drawnOf>, place: LitPlace, scene: ShownPlace['scene']): boolean =>
  -place.left < right && -place.top < bottom && scene.width - place.left > left && scene.height - place.top > top;

const joinedPlace = (slot: JoinedSlot, { places: [place], time }: LightFrame): ShownPlace[] => {
  const { scene } = slot;
  if (!scene || !place) return [];
  slot.shownFrom ??= time;
  return [{ slot, scene, place, isGone: false, seam: 0, share: Math.min(1, (time - slot.shownFrom) / CROSSING_MS) }];
};

const shownPlaces = (renderer: Renderer, frame: LightFrame): ShownPlace[] => {
  const { places, time } = frame, { slots, joined } = renderer, box = drawnOf(frame);
  if (renderer.isJoined) return joinedPlace(joined, frame);
  const shown = places.flatMap((place, at): Omit<ShownPlace, 'seam'>[] => {
    const slot = slots[at], scene = slot?.scene;
    if (!scene) return [];
    const isGone = places.length > 1 && !isDrawn(box, place, scene);
    slot.shownFrom ??= isGone ? LONG_SHOWN : time;
    slot.goneFrom = isGone ? slot.goneFrom ?? time : null;
    const done = Math.min(1, (time - (slot.goneFrom ?? slot.shownFrom)) / CROSSING_MS);
    return [{ slot, scene, place, isGone, share: isGone ? 1 - done : done }];
  });
  renderer.meetsFrom = shown.length > 1 ? renderer.meetsFrom ?? time : null;
  const met = Math.min(1, (time - (renderer.meetsFrom ?? time)) / CROSSING_MS, ...shown.map(({ share }) => share));
  const parts = shown.map((part) => ({ ...part, seam: Math.round(met * SEAM_STEPS) / SEAM_STEPS })), here = parts.filter(({ isGone }) => !isGone);
  return here.length > 0 ? [...here, ...parts.filter(({ isGone, share }) => isGone && share > 0)] : parts;
};

export { shownPlaces };
