/* @layer bridge-wasm @kind logic */
import type { Renderer } from './renderer-state.type';
import type { LightFrame, ShownPlace } from './renderer.type';

const shownPlaces = ({ slots }: Renderer, { places }: LightFrame): ShownPlace[] =>
  places.flatMap((place, at) => {
    const slot = slots[at];
    return slot?.scene ? [{ slot, scene: slot.scene, place }] : [];
  });

export { shownPlaces };
