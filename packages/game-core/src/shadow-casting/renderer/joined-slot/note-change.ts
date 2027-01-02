/* @layer bridge-wasm @kind logic */
import type { Layer } from '../../gl-passes';
import type { JoinedSlot } from './joined-slot.type';
import { stampOf } from './stamp-of';

const noteChange = (slot: JoinedSlot, layers: readonly (Layer | null)[]): void => {
  for (const layer of layers) if (layer) slot.stamps.set(layer, stampOf(slot, layer) + 1);
};

export { noteChange };
