/* @layer bridge-wasm @kind logic */
import type { ShownPlace } from '../renderer.type';
import type { JoinedSlot } from './joined-slot.type';

const panePlaces = ({ panes, laid }: JoinedSlot, part: ShownPlace): ShownPlace[] => laid.flatMap(({ left, top, scene }): ShownPlace[] => {
  const windows = panes.get(scene), { slot, place } = part;
  return windows ? [{ ...part, scene, slot: { ...slot, textures: { ...slot.textures, windows } }, place: { ...place, left: place.left - left, top: place.top - top } }] : [];
});

export { panePlaces };
