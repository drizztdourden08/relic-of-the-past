/* @layer bridge-wasm @kind logic */
import { drawnOf } from './drawn-of';
import { CROSSING_MS } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, LitPlace, ShownPlace } from './renderer.type';

const isDrawn = ([left, top, right, bottom]: ReturnType<typeof drawnOf>, place: LitPlace, scene: ShownPlace['scene']): boolean =>
  -place.left < right && -place.top < bottom && scene.width - place.left > left && scene.height - place.top > top;

const shownPlaces = ({ slots }: Renderer, frame: LightFrame): ShownPlace[] => {
  const { places, time } = frame, box = drawnOf(frame);
  const shown = places.flatMap((place, at): ShownPlace[] => {
    const slot = slots[at], scene = slot?.scene;
    if (!scene) return [];
    const isGone = places.length > 1 && !isDrawn(box, place, scene);
    slot.shownFrom ??= time;
    slot.goneFrom = isGone ? slot.goneFrom ?? time : null;
    const done = Math.min(1, (time - (slot.goneFrom ?? slot.shownFrom)) / CROSSING_MS);
    return [{ slot, scene, place, isGone, share: isGone ? 1 - done : done }];
  });
  const here = shown.filter(({ isGone }) => !isGone);
  return here.length > 0 ? [...here, ...shown.filter(({ isGone, share }) => isGone && share > 0)] : shown;
};

export { shownPlaces };
