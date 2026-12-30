/* @layer bridge-wasm @kind logic */
import type { GapInputs } from './frame-light.type';
import type { ShownPlace } from './renderer.type';

const NO_GAP: GapInputs = { floats: { u_gap: 0 }, vectors: { u_other: [0, 0, 0, 0] } };

const gapInputs = (part: ShownPlace, other: ShownPlace): GapInputs => {
  const left = part.place.left - other.place.left, top = part.place.top - other.place.top;
  return { floats: { u_gap: part.share }, vectors: { u_other: [left, top, left + other.scene.width, top + other.scene.height] } };
};

export { gapInputs, NO_GAP };
